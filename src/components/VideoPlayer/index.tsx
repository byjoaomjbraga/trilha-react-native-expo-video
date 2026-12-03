import { Button, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useVideoPlayer, VideoView } from "expo-video";

import { VideoPlayerProps } from "./props";
import { styles } from "./styles";

export default function VideoPlayer({
  video,
  onShare,
  onSave,
  onDiscard,
  error,
  isProcessing,
}: VideoPlayerProps) {
  const player = useVideoPlayer(video.uri, (videoPlayer) => {
    videoPlayer.loop = true;
  });

  return (
    <SafeAreaView style={styles.container}>
      <VideoView
        style={styles.video}
        player={player}
        nativeControls
      />
      <View style={styles.menuButton}>
        <Button title="Compartilhar" onPress={onShare} disabled={isProcessing} />
        <Button title="Salvar" onPress={onSave} disabled={isProcessing} />
        <Button title="Descartar" onPress={onDiscard} disabled={isProcessing} />
      </View>
      {isProcessing ? (
        <Text style={styles.message}>Processando vídeo...</Text>
      ) : null}
      {error ? <Text style={styles.message}>{error}</Text> : null}
    </SafeAreaView>
  );
}
