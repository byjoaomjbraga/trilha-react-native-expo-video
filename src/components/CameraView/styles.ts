import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
  },
  buttonContainer: {
    alignSelf: "flex-end",
    marginRight: 12,
    marginVertical: 24,
  },
  buttonRecord: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
  },
  buttonRecording: {
    backgroundColor: "#dc2626",
  },
  buttonText: {
    color: "black",
  },
  buttonTextRecording: {
    color: "white",
  },
  errorText: {
    position: "absolute",
    bottom: 144,
    left: 24,
    right: 24,
    color: "white",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    padding: 8,
    textAlign: "center",
  },
  loadingText: {
    position: "absolute",
    alignSelf: "center",
    bottom: 96,
    color: "white",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    padding: 8,
  },
});
