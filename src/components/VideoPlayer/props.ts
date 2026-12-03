export interface VideoPlayerProps {
  video: { uri: string };
  onShare: () => void | Promise<void>;
  onSave: () => void | Promise<void>;
  onDiscard: () => void | Promise<void>;
  error: string | null;
  isProcessing: boolean;
}
