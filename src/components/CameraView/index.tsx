import { useEffect, useRef, useState } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";

import { CameraView as ExpoCameraView } from "expo-camera";

import { CameraViewProps } from "./props";
import { styles } from "./styles";

export default function CameraView({
  cameraRef,
  isActive,
  isRecording,
  onRecord,
  onStopRecording,
  onCameraError,
  error,
}: CameraViewProps) {
  const [isCameraReady, setIsCameraReady] = useState(false);
  const previousIsActive = useRef(isActive);

  useEffect(() => {
    if (!isActive && isRecording) {
      return;
    }

    if (previousIsActive.current === isActive) {
      return;
    }

    previousIsActive.current = isActive;
    setIsCameraReady(false);

    const camera = cameraRef.current;
    if (!camera) {
      return;
    }

    const previewTransition = isActive
      ? camera.resumePreview()
      : camera.pausePreview();

    void previewTransition
      .then(() => {
        if (isActive && Platform.OS === "ios") {
          setIsCameraReady(true);
        }
      })
      .catch((previewError) => {
        onCameraError(
          `Não foi possível ${isActive ? "reativar" : "pausar"} a câmera: ${
            previewError instanceof Error
              ? previewError.message
              : "Erro desconhecido."
          }`,
        );
      });
  }, [cameraRef, isActive, isRecording, onCameraError]);

  return (
    <View style={styles.container}>
      <ExpoCameraView
        ref={cameraRef}
        style={styles.camera}
        active={isActive || isRecording}
        mode="video"
        videoQuality="1080p"
        mute={false}
        onCameraReady={() => setIsCameraReady(true)}
        onMountError={({ message }) => onCameraError(message)}
      />
      {isActive && isCameraReady ? (
        <View style={styles.overlay}>
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={isRecording ? onStopRecording : onRecord}
              style={[
                styles.buttonRecord,
                isRecording && styles.buttonRecording,
              ]}
            >
              <Text
                style={[
                  styles.buttonText,
                  isRecording && styles.buttonTextRecording,
                ]}
              >
                {isRecording ? "Parar gravação" : "Iniciar gravação"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}
      {isActive && error && !isCameraReady ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}
      {isActive && !isCameraReady ? (
        <Text style={styles.loadingText}>Preparando câmera...</Text>
      ) : null}
    </View>
  );
}
