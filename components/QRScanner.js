import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { GlobalStyles } from "../styles/GlobalStyles";

const QRScanner = ({ onScan, onClose }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    // Todavía cargando estado de permisos
    return (
      <View style={GlobalStyles.centerContainer}>
        <Text>Solicitando permiso para la cámara...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    // No hay permisos -> mostrar mensaje y botón para pedirlos
    return (
      <View style={GlobalStyles.centerContainer}>
        <Text style={GlobalStyles.errorText}>Sin acceso a la cámara</Text>
        <Button title="Permitir cámara" onPress={requestPermission} />
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }) => {
    setScanned(true);
    onScan(data);
    onClose();
  };

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={GlobalStyles.scanner}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />
      {scanned && (
        <Button title="Escanear de nuevo" onPress={() => setScanned(false)} />
      )}
    </View>
  );
};

export default QRScanner;
