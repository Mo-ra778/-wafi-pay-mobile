import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { money, transactionInfo, WalletTransaction } from "../../data";
import { COLORS } from "../../constants/theme";

interface TransactionRowProps {
  item: WalletTransaction;
  onPress: () => void;
}

export function TransactionRow({ item, onPress }: TransactionRowProps) {
  const info = transactionInfo(item.type, item.kind);
  const isIncome = item.kind === "income";

  return (
    <Pressable onPress={onPress} style={styles.txRow}>
      <View style={[styles.txIconBox, { backgroundColor: info.soft }]}>
        <MaterialCommunityIcons name={info.icon as any} size={20} color={info.color} />
      </View>
      <View style={{ flex: 1, marginHorizontal: 12 }}>
        <Text style={styles.txTitle}>{item.title}</Text>
        <Text style={styles.txSubtitle}>
          {item.subtitle} · {item.reference}
        </Text>
      </View>
      <Text
        style={[
          styles.txAmount,
          isIncome ? { color: COLORS.accent } : { color: COLORS.rose },
        ]}
      >
        {isIncome ? "+" : "-"}
        {money(item.amount, item.currency)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  txRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  txIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  txTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "right",
  },
  txSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    textAlign: "right",
    marginTop: 2,
  },
  txAmount: {
    fontSize: 14,
    fontWeight: "bold",
  },
});
