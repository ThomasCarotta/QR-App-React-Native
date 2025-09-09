import React from "react";
import { View, Text } from "react-native";
import { GlobalStyles } from "../styles/GlobalStyles";

const PaymentParser = ({ data }) => {
  if (!data || !data.startsWith("PAY:")) return null;

  try {
    const [id, amount, currency] = data.replace("PAY:", "").split("|");
    return (
      <View style={GlobalStyles.paymentInfo}>
        <Text>💳 Pago Detectado</Text>
        <Text>ID: {id}</Text>
        <Text>Monto: {amount}</Text>
        <Text>Moneda: {currency}</Text>
      </View>
    );
  } catch {
    return null;
  }
};

export default PaymentParser;
