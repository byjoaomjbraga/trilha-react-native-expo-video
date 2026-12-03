import { SafeAreaProvider } from "react-native-safe-area-context";

import VideoCaptureScreen from "./src/screens/VideoCaptureScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <VideoCaptureScreen />
    </SafeAreaProvider>
  );
}
