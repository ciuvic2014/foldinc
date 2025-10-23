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

export const ReceiveBitcoin = () => {
  const [amount, setAmount] = useState("");
  const [address, setAddress] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleMaxAmount = () => {
    // Set a reasonable max request amount
    setAmount("1.00000000");
  };

  const calculateUSDValue = (btcAmount: string) => {
    const numAmount = parseFloat(btcAmount);
    if (isNaN(numAmount) || numAmount <= 0) return "≈ $0.00 USD";
    return `≈ $${(numAmount * 30000).toFixed(2)} USD`;
  };

  const handleGenerateAddress = () => {
    // Generate a mock Bitcoin address
    const mockAddress = "bc1qxy2kgdygjrsqtzq2n0yrf2d7rkphfxlvnxh8qf";
    setAddress(mockAddress);
    Alert.alert("Address Generated", "New Bitcoin address generated!");
  };

  const handleCopyAddress = () => {
    if (address) {
      Alert.alert("Address Copied", "Bitcoin address copied to clipboard!");
    }
  };

  const handleGenerateRequest = () => {
    setIsProcessing(true);
    
    const requestDetails = amount 
      ? `Generate payment request for ${amount} BTC?`
      : "Generate payment request?";
    
    Alert.alert("Confirm Payment Request", requestDetails, [
      { text: "Cancel", style: "cancel", onPress: () => setIsProcessing(false) },
      {
        text: "Confirm",
        onPress: () => {
          const successMessage = amount 
            ? `Payment request for ${amount} BTC generated!`
            : "Payment request generated!";
          Alert.alert("Success", successMessage);
          setIsProcessing(false);
        },
      },
    ]);
  };

  return (
    <View style={styles.container} testID="receive-bitcoin-container">
      <View style={styles.header} testID="receive-bitcoin-header">
        <Text style={styles.title} testID="receive-bitcoin-title">Receive Bitcoin</Text>
        <Text style={styles.subtitle} testID="available-balance-subtitle">Available: 0.17500000 BTC</Text>
      </View>

      <View style={styles.form} testID="receive-bitcoin-form">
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
          <Text style={styles.label} testID="address-label">Your Bitcoin Address</Text>
          <View style={styles.inputWrapper} testID="address-input-wrapper">
            <TextInput
              style={styles.input}
              placeholder="Generate address to receive Bitcoin"
              value={address}
              editable={false}
              placeholderTextColor={Colors.light.icon}
              autoCapitalize="none"
              testID="address-input-field"
              accessibilityLabel="Your Bitcoin receiving address"
            />
            <TouchableOpacity 
              style={styles.maxButton} 
              onPress={address ? handleCopyAddress : handleGenerateAddress}
              testID="copy-address-button"
              accessibilityLabel={address ? "Copy Bitcoin address" : "Generate Bitcoin address"}
            >
              <Text style={styles.maxButtonText}>{address ? "Copy" : "Generate"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.feeContainer} testID="network-fee-container">
          <Text style={styles.feeText} testID="network-fee-label">Network Fee:</Text>
          <Text style={styles.feeAmount} testID="network-fee-amount">No fees for receiving</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.sendButton,
            (!amount || isProcessing) && styles.sendButtonDisabled,
          ]}
          onPress={handleGenerateRequest}
          disabled={!amount || isProcessing}
          testID="send-bitcoin-submit-button"
          accessibilityLabel="Generate payment request"
          accessibilityHint="Create a payment request for this amount"
        >
          <Text style={styles.sendButtonText} testID="send-button-text">
            {isProcessing ? "Generating..." : "Generate Payment Request"}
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
