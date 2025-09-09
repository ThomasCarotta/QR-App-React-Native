import { StyleSheet } from "react-native";

export const GlobalStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    width: "100%",
    backgroundColor: "white",
  },
  button: {
    marginTop: 15,
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  qrContainer: {
    marginBottom: 20,
  },
  scannedData: {
    marginTop: 10,
    fontSize: 16,
  },
  paymentInfo: {
    marginTop: 15,
    padding: 10,
    backgroundColor: "#d1ffd1",
    borderRadius: 8,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    marginBottom: 10,
  },
  scanner: {
    flex: 1,
  },
});
