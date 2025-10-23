import { ReceiveBitcoin } from "@/components/wallet/ReceiveBitcoin";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function ReceiveScreen() {
  return (
    <View style={styles.container}>
      <ReceiveBitcoin />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
  },
});
