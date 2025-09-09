import React from "react";
import { View } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { GlobalStyles } from "../styles/GlobalStyles";

const QRGenerator = ({ text }) => (
  <View style={GlobalStyles.qrContainer}>
    <QRCode value={text || " "} size={200} />
  </View>
);

export default QRGenerator;
