import { useEffect, useRef, useState } from "react";
import { AppState, Linking } from "react-native";
import {
  CameraView as ExpoCameraView,
  useCameraPermissions,
  useMicrophonePermissions,
} from "expo-camera";
import { File } from "expo-file-system";
import * as MediaLibrary from "expo-media-library";
import * as Sharing from "expo-sharing";

export interface CapturedVideo {
  uri: string;
}

export function useVideoCapture() {
  const cameraRef = useRef<ExpoCameraView | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [video, setVideo] = useState<CapturedVideo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [appState, setAppState] = useState(AppState.currentState);

  const [cameraPermission, requestCameraPermission, getCameraPermission] =
    useCameraPermissions();
  const [
    microphonePermission,
    requestMicrophonePermission,
    getMicrophonePermission,
  ] = useMicrophonePermissions();
  const [
    mediaPermission,
    requestMediaPermission,
    getMediaPermission,
  ] = MediaLibrary.usePermissions({
    writeOnly: true,
    granularPermissions: ["video"],
  });
  const shouldRefreshPermissions = useRef(false);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      setAppState(state);
      const camera = cameraRef.current;
      if (state !== "active" && isRecording && camera) {
        camera.stopRecording();
      }

      if (state !== "active" || !shouldRefreshPermissions.current) {
        return;
      }

      shouldRefreshPermissions.current = false;
      void Promise.all([
        getCameraPermission(),
        getMicrophonePermission(),
        getMediaPermission(),
      ]).catch((permissionError) => {
        setError(
          `Não foi possível atualizar as permissões: ${getErrorMessage(permissionError)}`,
        );
      });
    });

    return () => subscription.remove();
  }, [
    getCameraPermission,
    getMediaPermission,
    getMicrophonePermission,
    isRecording,
  ]);

  const requestCameraAccess = async () => {
    setError(null);
    try {
      if (!cameraPermission?.granted && cameraPermission?.canAskAgain) {
        await requestCameraPermission();
      }
      if (!microphonePermission?.granted && microphonePermission?.canAskAgain) {
        await requestMicrophonePermission();
      }
    } catch (requestError) {
      setError(
        `Não foi possível solicitar as permissões: ${getErrorMessage(requestError)}`,
      );
    }
  };

  const recordVideo = async () => {
    const camera = cameraRef.current;
    if (!camera || isRecording) {
      return;
    }

    setError(null);
    setIsRecording(true);
    try {
      const recordedVideo = await camera.recordAsync({ maxDuration: 60 });
      if (recordedVideo) {
        setVideo(recordedVideo);
      }
    } catch (recordingError) {
      setError(
        `Não foi possível gravar o vídeo: ${getErrorMessage(recordingError)}`,
      );
    } finally {
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    const camera = cameraRef.current;
    if (!camera) {
      return;
    }

    camera.stopRecording();
  };

  const saveVideo = async () => {
    if (!video) {
      return;
    }

    setError(null);
    setIsProcessing(true);
    try {
      const permission = mediaPermission?.granted
        ? mediaPermission
        : await requestMediaPermission();
      if (!permission.granted) {
        if (!permission.canAskAgain) {
          shouldRefreshPermissions.current = true;
          try {
            await Linking.openSettings();
          } catch (settingsError) {
            shouldRefreshPermissions.current = false;
            throw new Error(
              `A permissão foi negada e não foi possível abrir as configurações: ${getErrorMessage(settingsError)}`,
            );
          }
          throw new Error(
            "A permissão para salvar vídeos foi negada. Ative o acesso nas configurações do dispositivo.",
          );
        }
        throw new Error("A permissão para salvar vídeos foi negada.");
      }

      await MediaLibrary.Asset.create(video.uri);
      setVideo(null);
      try {
        deleteTemporaryVideo(video.uri);
      } catch (cleanupError) {
        setError(
          `Vídeo salvo, mas não foi possível remover o arquivo temporário: ${getErrorMessage(cleanupError)}`,
        );
      }
    } catch (saveError) {
      setError(`Não foi possível salvar o vídeo: ${getErrorMessage(saveError)}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const shareVideo = async () => {
    if (!video) {
      return;
    }

    setError(null);
    setIsProcessing(true);
    try {
      if (!(await Sharing.isAvailableAsync())) {
        throw new Error("O compartilhamento não está disponível neste dispositivo.");
      }

      await Sharing.shareAsync(video.uri, { mimeType: "video/mp4" });
    } catch (sharingError) {
      setError(
        `Não foi possível compartilhar o vídeo: ${getErrorMessage(sharingError)}`,
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const discardVideo = () => {
    if (!video) {
      return;
    }

    const videoUri = video.uri;
    setVideo(null);
    setError(null);
    try {
      deleteTemporaryVideo(videoUri);
    } catch (cleanupError) {
      setError(
        `Gravação descartada, mas não foi possível remover o arquivo temporário: ${getErrorMessage(cleanupError)}`,
      );
    }
  };

  const openPermissionSettings = async () => {
    setError(null);
    shouldRefreshPermissions.current = true;
    try {
      await Linking.openSettings();
    } catch (settingsError) {
      shouldRefreshPermissions.current = false;
      setError(
        `Não foi possível abrir as configurações do aplicativo: ${getErrorMessage(settingsError)}`,
      );
    }
  };

  return {
    cameraRef,
    canRequestPermissions:
      Boolean(
        cameraPermission &&
          !cameraPermission.granted &&
          cameraPermission.canAskAgain,
      ) ||
      Boolean(
        microphonePermission &&
          !microphonePermission.granted &&
          microphonePermission.canAskAgain,
      ),
    error,
    isAppActive: appState === "active",
    hasPermanentlyDeniedPermissions:
      Boolean(
        cameraPermission &&
          !cameraPermission.granted &&
          !cameraPermission.canAskAgain,
      ) ||
      Boolean(
        microphonePermission &&
          !microphonePermission.granted &&
          !microphonePermission.canAskAgain,
      ),
    hasCameraAccess:
      Boolean(cameraPermission?.granted) &&
      Boolean(microphonePermission?.granted),
    isCheckingPermissions: !cameraPermission || !microphonePermission,
    isProcessing,
    isRecording,
    requestCameraAccess,
    openPermissionSettings,
    recordVideo,
    stopRecording,
    saveVideo,
    shareVideo,
    discardVideo,
    video,
    setError,
  };
}

function deleteTemporaryVideo(uri: string) {
  const file = new File(uri);
  if (file.exists) {
    file.delete();
  }
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Erro desconhecido.";
}
