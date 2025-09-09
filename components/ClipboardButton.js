import React from "react";
import { TouchableOpacity, Text, Alert } from "react-native";
import * as Clipboard from "expo-clipboard";
import { GlobalStyles } from "../styles/GlobalStyles";

const ClipboardButton = ({ text }) => {
  const copyToClipboard = async () => {
    if (text) {
      await Clipboard.setStringAsync(text);
      Alert.alert("Copiado", "Texto copiado al portapapeles");
    }
  };

  return (
    <TouchableOpacity style={GlobalStyles.button} onPress={copyToClipboard}>
      <Text style={GlobalStyles.buttonText}>📋 Copiar al portapapeles</Text>
    </TouchableOpacity>
  );
};

export default ClipboardButton;
