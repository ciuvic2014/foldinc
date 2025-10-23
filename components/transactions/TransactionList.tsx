import { Colors } from "@/constants/Colors";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const MOCK_TRANSACTIONS = [
  {
    id: "1",
    type: "receive",
    amount: 0.05,
    timestamp: new Date(Date.now() - 3600000),
    address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    status: "completed",
  },
  {
    id: "2",
    type: "send",
    amount: 0.025,
    timestamp: new Date(Date.now() - 7200000),
    address: "1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2",
    status: "completed",
  },
  {
    id: "3",
    type: "receive",
    amount: 0.1,
    timestamp: new Date(Date.now() - 86400000),
    address: "1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2",
    status: "completed",
  },
  {
    id: "4",
    type: "send",
    amount: 0.01,
    timestamp: new Date(Date.now() - 172800000),
    address: "1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2",
    status: "completed",
  },
  {
    id: "5",
    type: "receive",
    amount: 0.001,
    timestamp: new Date(Date.now() - 259200000),
    address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    status: "pending",
  },
  {
    id: "6",
    type: "send",
    amount: 0.00000001,
    timestamp: new Date(Date.now() - 1000),
    address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    status: "completed",
  },
];

export const TransactionList = () => {
  const renderTransaction = ({ item }: { item: any }) => {
    const formatAmount = (amount: number) => {
      return amount >= 0 ? `+${amount.toFixed(8)} BTC` : `-${Math.abs(amount).toFixed(8)} BTC`;
    };

    const formatAddress = (address: string) => {
      return address.length > 20 ? `${address.substring(0, 20)}...` : address;
    };

    const formatTimestamp = (timestamp: Date) => {
      const now = new Date();
      const diff = now.getTime() - timestamp.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      
      if (hours < 1) return "Just now";
      if (hours < 24) return `${hours}h ago`;
      const days = Math.floor(hours / 24);
      return `${days}d ago`;
    };

    return (
      <View style={styles.transactionItem} testID={`transaction-item-${item.id}`}>
        <View style={styles.iconContainer} testID={`transaction-icon-${item.id}`}>
          <Text style={styles.transactionIcon} testID={`transaction-direction-${item.id}`}>
            {item.type === "receive" ? "↓" : "↑"}
          </Text>
        </View>
        <View style={styles.detailsContainer} testID={`transaction-details-${item.id}`}>
          <Text style={styles.transactionType} testID={`transaction-type-${item.id}`}>
            {item.type === "receive" ? "Received" : "Sent"}
          </Text>
          <Text style={styles.address} testID={`transaction-address-${item.id}`}>{formatAddress(item.address)}</Text>
          <Text style={styles.timestamp} testID={`transaction-timestamp-${item.id}`}>{formatTimestamp(item.timestamp)}</Text>
        </View>
        <View style={styles.amountContainer} testID={`transaction-amount-container-${item.id}`}>
          <Text style={[
            styles.amount,
            { color: item.type === "receive" ? "#4CAF50" : "#F44336" }
          ]} testID={`transaction-amount-${item.id}`}>
            {formatAmount(item.amount)}
          </Text>
          <Text style={styles.status} testID={`transaction-status-${item.id}`}>{item.status}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container} testID="transaction-list-container">
      <FlatList
        data={MOCK_TRANSACTIONS}
        keyExtractor={(item) => item.id}
        renderItem={renderTransaction}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        testID="transaction-flatlist"
        ListHeaderComponent={
          <>
            <View style={styles.header} testID="transaction-history-header">
              <Text style={styles.title} testID="transaction-history-title">Transaction History</Text>
            </View>
          </>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.icon,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
  listContent: {
    padding: 8,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 12,
  },
  iconContainer: {
    width: 20,
    height: 20,
    borderRadius: 20,
    backgroundColor: Colors.light.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  detailsContainer: {
    flex: 1,
    marginRight: 12,
  },
  transactionType: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  address: {
    fontSize: 14,
    color: Colors.light.icon,
    marginBottom: 4,
  },
  timestamp: {
    fontSize: 12,
    color: Colors.light.icon,
  },
  amountContainer: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 16,
    fontWeight: "600",
  },
  separator: {
    height: 1,
    backgroundColor: Colors.light.icon,
    opacity: 0.1,
    marginVertical: 8,
  },
  transactionIcon: {
    fontSize: 16,
    fontWeight: "bold",
  },
  status: {
    fontSize: 12,
    color: Colors.light.icon,
    marginTop: 2,
  },
});
