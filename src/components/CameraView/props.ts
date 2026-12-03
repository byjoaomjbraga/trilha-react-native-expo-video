import type { CameraView } from "expo-camera";

export interface CameraViewProps {
  cameraRef: React.RefObject<CameraView | null>;
  isActive: boolean;
  isRecording: boolean;
  onRecord: () => void | Promise<void>;
  onStopRecording: () => void;
  onCameraError: (message: string) => void;
  error: string | null;
}
