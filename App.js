import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import QRGenerator from "./components/QRGenerator";
import QRScanner from "./components/QRScanner";
import PaymentParser from "./components/PaymentParser";
import ClipboardButton from "./components/ClipboardButton";
import { GlobalStyles } from "./styles/GlobalStyles";

export default function App() {
  const [inputText, setInputText] = useState("");
  const [scannedData, setScannedData] = useState("");
  const [showScanner, setShowScanner] = useState(false);

  const handleScan = (data) => {
    setScannedData(data);
  };

  if (showScanner) {
    return (
      <QRScanner
        onScan={handleScan}
        onClose={() => setShowScanner(false)}
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={GlobalStyles.container}>
      <Text style={GlobalStyles.title}>📱 Generador y Escáner QR</Text>

      {/* Generador QR */}
      <TextInput
        style={GlobalStyles.input}
        placeholder="Ingresa texto para generar QR"
        value={inputText}
        onChangeText={setInputText}
      />
      <QRGenerator text={inputText} />

      {/* Botón escanear */}
      <TouchableOpacity style={GlobalStyles.button} onPress={() => setShowScanner(true)}>
        <Text style={GlobalStyles.buttonText}>🔍 Escanear QR</Text>
      </TouchableOpacity>

      {/* Datos escaneados */}
      {scannedData ? (
        <View style={{ marginTop: 20 }}>
          <Text style={GlobalStyles.scannedData}>📋 Último escaneo: {scannedData}</Text>
          <PaymentParser data={scannedData} />
          <ClipboardButton text={scannedData} />
        </View>
      ) : null}
    </ScrollView>
  );
}
