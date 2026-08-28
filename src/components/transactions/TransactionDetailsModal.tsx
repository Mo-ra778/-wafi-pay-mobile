import React from "react";
import { Modal, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { money, transactionInfo, WalletTransaction } from "../../data";
import { COLORS } from "../../constants/theme";

interface TransactionDetailsModalProps {
  transaction: WalletTransaction | null;
  onClose: () => void;
}

export function TransactionDetailsModal({
  transaction,
  onClose,
}: TransactionDetailsModalProps) {
  if (!transaction) return null;

  const info = transactionInfo(transaction.type, transaction.kind);
  const isIncome = transaction.kind === "income";

  const handleShareTransaction = async () => {
    const text = `🧾 *تفاصيل الحركة المالية - وافي (Wafi Pay)*\n-----------------------\nالبيان: ${transaction.title}\nالمبلغ: ${isIncome ? "+" : "-"}${money(transaction.amount, transaction.currency)}\nرقم المرجع: ${transaction.reference}\nالتاريخ: ${transaction.subtitle}\nالحالة: مكتملة وموثقة`;
    try {
      await Share.share({ message: text });
    } catch (e) {
      console.warn("Share error:", e);
    }
  };

  return (
    <Modal visible={!!transaction} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>تفاصيل الحركة المالية</Text>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <MaterialCommunityIcons name="close" size={22} color={COLORS.muted} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ alignItems: "center", marginVertical: 10 }}>
              <View
                style={[
                  styles.txIconLarge,
                  { backgroundColor: isIncome ? COLORS.accentSoft : COLORS.roseSoft },
                ]}
              >
                <MaterialCommunityIcons
                  name={info.icon as any}
                  size={36}
                  color={isIncome ? COLORS.accent : COLORS.rose}
                />
              </View>
              <Text
                style={[
                  styles.txDetailAmount,
                  isIncome ? { color: COLORS.accent } : { color: COLORS.rose },
                ]}
              >
                {isIncome ? "+" : "-"}
                {money(transaction.amount, transaction.currency)}
              </Text>
              <Text style={styles.txDetailTitle}>{transaction.title}</Text>
              <View style={styles.completedBadge}>
                <MaterialCommunityIcons name="check-circle" size={14} color={COLORS.accent} />
                <Text style={styles.completedBadgeText}>عملية مكتملة وموثقة</Text>
              </View>
            </View>

            <View style={styles.receiptDetails}>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>نوع الحركة:</Text>
                <Text style={styles.receiptVal}>{info.label}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>رقم المرجع / السند:</Text>
                <Text
                  style={[
                    styles.receiptVal,
                    { fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace" },
                  ]}
                >
                  {transaction.reference}
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>التاريخ والوقت:</Text>
                <Text style={styles.receiptVal}>{transaction.subtitle}</Text>
              </View>
              {transaction.note ? (
                <View style={styles.receiptRow}>
                  <Text style={styles.receiptLabel}>البيان / ملاحظات:</Text>
                  <Text style={styles.receiptVal}>{transaction.note}</Text>
                </View>
              ) : null}
            </View>

            <View style={{ flexDirection: "row", gap: 8, marginTop: 20, width: "100%" }}>
              <Pressable
                onPress={handleShareTransaction}
                style={[styles.primaryBtn, { flex: 1, backgroundColor: COLORS.blue }]}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <MaterialCommunityIcons name="share-variant-outline" size={18} color="#FFFFFF" />
                  <Text style={styles.primaryBtnText}>مشاركة الإشعار</Text>
                </View>
              </Pressable>
              <Pressable
                onPress={onClose}
                style={[styles.primaryBtn, { flex: 1, backgroundColor: COLORS.ink }]}
              >
                <Text style={styles.primaryBtnText}>إغلاق</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 14,
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  closeBtn: {
    padding: 4,
  },
  txIconLarge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  txDetailAmount: {
    fontSize: 26,
    fontWeight: "900",
    marginBottom: 4,
  },
  txDetailTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.ink,
    marginBottom: 6,
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.accentSoft,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  completedBadgeText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: "bold",
  },
  receiptDetails: {
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    gap: 8,
    marginTop: 8,
  },
  receiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  receiptLabel: {
    fontSize: 11,
    color: COLORS.muted,
  },
  receiptVal: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
});
