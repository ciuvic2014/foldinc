import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const MOCK_BALANCE = 0.175;

export const WalletBalance = () => {
  const handleSendPress = () => {
    console.log("Send button pressed! Navigating to /send");
    router.push("/send");
  };

  const handleReceivePress = () => {
    console.log("Receive button pressed! Navigating to /receive");
    router.push("/receive");
  };
  return (
    <View style={styles.container} testID="wallet-balance-container">
      <View style={styles.balanceContainer} testID="balance-display-container">
        <Text style={styles.label} testID="available-balance-label">Available Balance</Text>
        <View style={styles.amountRow} testID="balance-amount-row">
          <Text style={styles.balance} testID="btc-balance-amount">{MOCK_BALANCE.toFixed(8)}</Text>
          <Text style={styles.currency} testID="btc-currency-label"> BTC</Text>
        </View>

        <Text style={styles.fiatValue} testID="usd-balance-value">≈ $5,250.00 USD</Text>
      </View>

      <View style={styles.actionsContainer} testID="wallet-actions-container">
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleReceivePress}
          accessibilityLabel="Receive Bitcoin Button"
          accessibilityHint="Navigate to receive Bitcoin screen"
          testID="wallet-receive-button"
          accessible={true}
          accessibilityRole="button"
        >
          <View
            style={[styles.actionIcon, { backgroundColor: Colors.light.tint }]}
          >
            <IconSymbol size={24} name="arrow.down.left" color="#FFF" />
          </View>
          <Text style={styles.actionText}>Receive</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={handleSendPress}
          accessibilityLabel="Send Bitcoin Button"
          accessibilityHint="Navigate to send Bitcoin screen"
          testID="wallet-send-button"
          accessible={true}
          accessibilityRole="button"
        >
          <View style={[styles.actionIcon, { backgroundColor: "#FF6B6B" }]}>
            <IconSymbol size={24} name="arrow.up.right" color="#FFF" />
          </View>
          <Text style={styles.actionText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginBottom: 16,
  },
  balanceContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: Colors.light.icon,
    marginBottom: 8,
  },
  amountRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  balance: {
    paddingTop: 10,
    fontSize: 32,
    fontWeight: "bold",
  },
  currency: {
    fontSize: 20,
    fontWeight: "500",
    color: Colors.light.icon,
  },
  fiatValue: {
    fontSize: 16,
    color: Colors.light.icon,
    marginTop: 8,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 16,
  },
  actionButton: {
    alignItems: "center",
    padding: 12,
    minWidth: 80,
    minHeight: 80,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
