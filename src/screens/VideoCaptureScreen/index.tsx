import { Button, StyleSheet, Text, View } from "react-native";

import CameraView from "../../components/CameraView";
import VideoPlayer from "../../components/VideoPlayer";
import { useVideoCapture } from "../../hooks/useVideoCapture";

export default function VideoCaptureScreen() {
  const capture = useVideoCapture();

  if (capture.isCheckingPermissions) {
    return (
      <View style={styles.messageContainer}>
        <Text>Verificando permissões da câmera e do microfone...</Text>
      </View>
    );
  }

  if (!capture.hasCameraAccess) {
    return (
      <View style={styles.messageContainer}>
        <Text>Permita o acesso à câmera e ao microfone para gravar vídeos.</Text>
        {capture.error ? <Text>{capture.error}</Text> : null}
        {capture.canRequestPermissions ? (
          <Button
            title="Solicitar permissões"
            onPress={capture.requestCameraAccess}
          />
        ) : null}
        {capture.hasPermanentlyDeniedPermissions ? (
          <>
            <Text>
              Uma permissão foi negada. Ative o acesso nas configurações do
              dispositivo.
            </Text>
            <Button
              title="Abrir configurações"
              onPress={capture.openPermissionSettings}
            />
          </>
        ) : null}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        cameraRef={capture.cameraRef}
        isActive={!capture.video && capture.isAppActive}
        isRecording={capture.isRecording}
        onRecord={capture.recordVideo}
        onStopRecording={capture.stopRecording}
        onCameraError={capture.setError}
        error={capture.error}
      />
      {capture.video ? (
        <View style={styles.videoOverlay}>
          <VideoPlayer
            video={capture.video}
            onShare={capture.shareVideo}
            onSave={capture.saveVideo}
            onDiscard={capture.discardVideo}
            error={capture.error}
            isProcessing={capture.isProcessing}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  messageContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  videoOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
});
