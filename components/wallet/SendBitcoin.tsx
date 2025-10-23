import { Colors } from "@/constants/Colors";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export const SendBitcoin = () => {
  const [amount, setAmount] = useState("");
  const [address, setAddress] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleMaxAmount = () => {
    // Bug: Sets full balance without accounting for network fee
    setAmount("0.17500000");
  };

  const calculateUSDValue = (btcAmount: string) => {
    const numAmount = parseFloat(btcAmount);
    if (isNaN(numAmount) || numAmount <= 0) return "≈ $0.00 USD";
    // Bug: Only calculates USD for amounts > 0.001 BTC, shows $0.00 for smaller amounts
    if (numAmount < 0.001) return "≈ $0.00 USD";
    return `≈ $${(numAmount * 30000).toFixed(2)} USD`;
  };

  const isValidBitcoinAddress = (addr: string) => {
    if (!addr || addr.length < 26 || addr.length > 35) return false;
    // Basic validation - starts with 1, 3, or bc1
    return addr.startsWith('1') || addr.startsWith('3') || addr.startsWith('bc1');
  };

  const handleSend = () => {
    if (!isValidBitcoinAddress(address)) {
      Alert.alert("Error", "Invalid Bitcoin address format");
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert("Error", "Amount must be greater than 0");
      return;
    }

    if (numAmount > 0.175) {
      Alert.alert("Error", "Insufficient balance");
      return;
    }

    setIsProcessing(true);
    Alert.alert("Confirm Transaction", `Send ${amount} BTC to ${address}?`, [
      { text: "Cancel", style: "cancel", onPress: () => setIsProcessing(false) },
      {
        text: "Confirm",
        onPress: () => {
          Alert.alert("Success", "Transaction initiated! (Mock)");
          setIsProcessing(false);
        },
      },
    ]);
  };

  return (
    <View style={styles.container} testID="send-bitcoin-container">
      <View style={styles.header} testID="send-bitcoin-header">
        <Text style={styles.title} testID="send-bitcoin-title">Send Bitcoin</Text>
        <Text style={styles.subtitle} testID="available-balance-subtitle">Available: 0.17500000 BTC</Text>
      </View>

      <View style={styles.form} testID="send-bitcoin-form">
        <View style={styles.inputContainer} testID="amount-input-container">
          <Text style={styles.label} testID="amount-label">Amount (BTC)</Text>
          <View style={styles.inputWrapper} testID="amount-input-wrapper">
            <TextInput
              style={styles.input}
              placeholder="0.00000000"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
              placeholderTextColor={Colors.light.icon}
              testID="amount-input-field"
              accessibilityLabel="Bitcoin amount input"
            />
            <TouchableOpacity 
              style={styles.maxButton} 
              onPress={handleMaxAmount}
              testID="max-amount-button"
              accessibilityLabel="Set maximum amount"
            >
              <Text style={styles.maxButtonText}>MAX</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.fiatValue} testID="usd-amount-display">{calculateUSDValue(amount)}</Text>
        </View>

        <View style={styles.inputContainer} testID="address-input-container">
          <Text style={styles.label} testID="address-label">Recipient Address</Text>
          <View style={styles.inputWrapper} testID="address-input-wrapper">
            <TextInput
              style={styles.input}
              placeholder="Enter Bitcoin address"
              value={address}
              onChangeText={setAddress}
              placeholderTextColor={Colors.light.icon}
              autoCapitalize="none"
              testID="address-input-field"
              accessibilityLabel="Bitcoin recipient address input"
            />
          </View>
        </View>

        <View style={styles.feeContainer} testID="network-fee-container">
          <Text style={styles.feeText} testID="network-fee-label">Network Fee:</Text>
          <Text style={styles.feeAmount} testID="network-fee-amount">0.00001 BTC</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.sendButton,
            (!amount || !address || isProcessing) && styles.sendButtonDisabled,
          ]}
          onPress={handleSend}
          disabled={!amount || !address || isProcessing}
          testID="send-bitcoin-submit-button"
          accessibilityLabel="Send Bitcoin transaction"
          accessibilityHint="Submit the Bitcoin transaction"
        >
          <Text style={styles.sendButtonText} testID="send-button-text">
            {isProcessing ? "Processing..." : "Send Bitcoin"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.icon + "20",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.icon,
  },
  form: {
    padding: 20,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.light.icon + "40",
    borderRadius: 12,
    backgroundColor: Colors.light.background,
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  maxButton: {
    paddingHorizontal: 12,
    height: 30,
    backgroundColor: Colors.light.tint + "20",
    borderRadius: 15,
    justifyContent: "center",
    marginRight: 8,
  },
  maxButtonText: {
    color: Colors.light.tint,
    fontWeight: "600",
    fontSize: 12,
  },
  scanButton: {
    padding: 12,
  },
  fiatValue: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.light.icon,
  },
  feeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: Colors.light.icon + "10",
    borderRadius: 12,
    marginBottom: 24,
  },
  feeText: {
    fontSize: 14,
    color: Colors.light.icon,
  },
  feeAmount: {
    fontSize: 14,
    fontWeight: "500",
  },
  sendButton: {
    backgroundColor: Colors.light.tint,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  sendButtonDisabled: {
    backgroundColor: Colors.light.icon + "40",
  },
  sendButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
