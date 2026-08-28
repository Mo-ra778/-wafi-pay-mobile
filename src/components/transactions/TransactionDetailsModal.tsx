import React, { useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Haptics from "expo-haptics";
import * as Clipboard from "expo-clipboard";
import { currencyMeta, money, transactionInfo, WalletTransaction } from "../../data";
import { COLORS } from "../../constants/theme";

interface TransactionDetailsModalProps {
  transaction: WalletTransaction | null;
  onClose: () => void;
}

export function TransactionDetailsModal({
  transaction,
  onClose,
}: TransactionDetailsModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!transaction) return null;

  const info = transactionInfo(transaction.type, transaction.kind);
  const isIncome = transaction.kind === "income";

  const copyToClipboard = async (text: string, key: string) => {
    await Clipboard.setStringAsync(text);
    setCopiedKey(key);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleShareTransaction = async () => {
    const typeTitle =
      transaction.type === "transfer"
        ? isIncome ? "تحويل محفظة وارد" : "تحويل محفظة صادر"
        : transaction.type === "remittance"
        ? "حوالة نقدية كاش (جاهزة للاستلام)"
        : transaction.type === "exchange"
        ? "عملية مصارفة وتبديل عملات"
        : transaction.type === "deposit"
        ? "إيداع نقدي في المحفظة"
        : transaction.type === "withdraw"
        ? "سحب نقدي كاش (OTP)"
        : "حركة مالية موثقة";

    const text = `🧾 *إشعار حركة مالية - وافي (Wafi Pay)*
───────────────────────
📌 *نوع العملية:* ${typeTitle}
💰 *المبلغ:* ${isIncome ? "+" : "-"}${money(transaction.amount, transaction.currency)}
🔖 *رقم السند/المرجع:* ${transaction.reference}
📅 *التاريخ والوقت:* ${transaction.subtitle}
${transaction.note ? `📝 *البيان:* ${transaction.note}\n` : ""}🔒 *الحالة:* مكتملة ومقيدة في دفتر الأستاذ
───────────────────────
تطبيق وافي للمدفوعات والحوالات الذكية`;

    try {
      await Share.share({ message: text });
    } catch (e) {
      console.warn("Share error:", e);
    }
  };

  // Extract remittance code if present
  const remittanceCodeMatch =
    transaction.note?.match(/REM-[A-Z0-9]+/i) ||
    transaction.reference.match(/^REM-[A-Z0-9]+/i);
  const remittanceCode = remittanceCodeMatch ? remittanceCodeMatch[0] : transaction.reference;

  return (
    <Modal visible={!!transaction} animationType="slide" transparent statusBarTranslucent>
      <View style={styles.modalOverlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.modalContent}>
          {/* Header Bar */}
          <View style={styles.modalHeader}>
            <Pressable onPress={onClose} style={styles.closeBtn} hitSlop={10}>
              <MaterialCommunityIcons name="close" size={20} color={COLORS.muted} />
            </Pressable>
            <Text style={styles.modalTitle}>تفاصيل السند المالي</Text>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
            {/* HERO AMOUNT & STATUS BADGE */}
            <View style={styles.heroBox}>
              <View
                style={[
                  styles.txIconLarge,
                  { backgroundColor: isIncome ? "#ECFDF5" : "#FFF1F2" },
                ]}
              >
                <MaterialCommunityIcons
                  name={info.icon as any}
                  size={36}
                  color={isIncome ? "#059669" : "#E11D48"}
                />
              </View>

              <Text
                style={[
                  styles.txDetailAmount,
                  isIncome ? { color: "#059669" } : { color: "#E11D48" },
                ]}
              >
                {isIncome ? "+" : "-"}
                {money(transaction.amount, transaction.currency)}
              </Text>

              <Text style={styles.txDetailTitle}>{transaction.title}</Text>

              <View style={styles.completedBadge}>
                <MaterialCommunityIcons name="shield-check" size={14} color="#0D9488" />
                <Text style={styles.completedBadgeText}>عملية موثقة ومقيدة في الحساب</Text>
              </View>
            </View>

            {/* 1. TAILORED PANEL: CASH REMITTANCE (حوالة كاش) */}
            {transaction.type === "remittance" && (
              <View style={styles.specialCard}>
                <View style={styles.specialCardHeader}>
                  <MaterialCommunityIcons name="cash-fast" size={20} color="#D97706" />
                  <Text style={styles.specialCardTitle}>بيانات الحوالة النقدية الكاش</Text>
                </View>

                {/* Prominent Remittance Code */}
                <View style={styles.codeHighlightBox}>
                  <Text style={styles.codeHighlightLabel}>رقم / كود صرف الحوالة</Text>
                  <Text style={styles.codeHighlightValue}>{remittanceCode}</Text>
                  <Pressable
                    onPress={() => copyToClipboard(remittanceCode, "rem_code")}
                    style={styles.copyPillBtn}
                  >
                    <MaterialCommunityIcons
                      name={copiedKey === "rem_code" ? "check" : "content-copy"}
                      size={14}
                      color="#FFFFFF"
                    />
                    <Text style={styles.copyPillBtnText}>
                      {copiedKey === "rem_code" ? "تم النسخ!" : "نسخ رقم الحوالة"}
                    </Text>
                  </Pressable>
                </View>

                <View style={styles.detailsTable}>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>المستفيد المستلم:</Text>
                    <Text style={styles.tableValue}>
                      {transaction.note?.match(/إلى\s+([^,]+)/)?.[1]?.trim() || "مستلم نقدية"}
                    </Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>مبلغ الحوالة الصافي:</Text>
                    <Text style={[styles.tableValue, { color: "#D97706", fontWeight: "bold" }]}>
                      {money(transaction.amount, transaction.currency)}
                    </Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>رسوم الإصدار:</Text>
                    <Text style={styles.tableValue}>
                      {transaction.fee ? money(transaction.fee, transaction.currency) : "0.00"}
                    </Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>مكان الاستلام:</Text>
                    <Text style={[styles.tableValue, { color: "#0D9488" }]}>أي وكيل معتمد أو نقطة صرافة</Text>
                  </View>
                </View>
              </View>
            )}

            {/* 2. TAILORED PANEL: P2P TRANSFER (تحويل لمشترك) */}
            {transaction.type === "transfer" && (
              <View style={styles.detailsCard}>
                <Text style={styles.detailsCardHeader}>بيانات التحويل المالي</Text>
                <View style={styles.detailsTable}>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>نوع التحويل:</Text>
                    <Text style={styles.tableValue}>{isIncome ? "تحويل محفظة وارد" : "تحويل محفظة صادر"}</Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>الطرف المعني:</Text>
                    <Text style={styles.tableValue}>{transaction.note || "مشترك في المحفظة"}</Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>العملة:</Text>
                    <Text style={styles.tableValue}>{currencyMeta[transaction.currency]?.label || transaction.currency}</Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>رسوم التحويل:</Text>
                    <Text style={[styles.tableValue, { color: "#059669" }]}>مجاناً 0%</Text>
                  </View>
                </View>
              </View>
            )}

            {/* 3. TAILORED PANEL: CURRENCY EXCHANGE (مصارفة عملات) */}
            {transaction.type === "exchange" && (
              <View style={[styles.specialCard, { borderColor: "#BFDBFE", backgroundColor: "#F8FAFC" }]}>
                <View style={styles.specialCardHeader}>
                  <MaterialCommunityIcons name="swap-horizontal-circle" size={20} color="#2563EB" />
                  <Text style={[styles.specialCardTitle, { color: "#1E40AF" }]}>بيانات المصارفة والتبديل</Text>
                </View>
                <View style={styles.detailsTable}>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>العملة والعملية:</Text>
                    <Text style={styles.tableValue}>{transaction.title}</Text>
                  </View>
                  {transaction.note ? (
                    <View style={styles.noteBox}>
                      <Text style={styles.noteBoxText}>{transaction.note}</Text>
                    </View>
                  ) : null}
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>رسوم المصارفة:</Text>
                    <Text style={[styles.tableValue, { color: "#059669" }]}>0% (بدون رسوم إضافية)</Text>
                  </View>
                </View>
              </View>
            )}

            {/* 4. TAILORED PANEL: DEPOSIT (إيداع نقدي) */}
            {transaction.type === "deposit" && (
              <View style={styles.detailsCard}>
                <Text style={styles.detailsCardHeader}>تفاصيل الإيداع النقدي</Text>
                <View style={styles.detailsTable}>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>طريقة التغذية:</Text>
                    <Text style={styles.tableValue}>إيداع نقدي مباشر عبر الوكيل المعتمد</Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>المبلغ المضاف:</Text>
                    <Text style={[styles.tableValue, { color: "#059669", fontWeight: "bold" }]}>
                      +{money(transaction.amount, transaction.currency)}
                    </Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>البيان:</Text>
                    <Text style={styles.tableValue}>{transaction.note || "إيداع وتغذية رصيد المحفظة"}</Text>
                  </View>
                </View>
              </View>
            )}

            {/* 5. TAILORED PANEL: WITHDRAWAL (سحب نقدي OTP) */}
            {transaction.type === "withdraw" && (
              <View style={[styles.specialCard, { borderColor: "#FDE68A", backgroundColor: "#FFFDF5" }]}>
                <View style={styles.specialCardHeader}>
                  <MaterialCommunityIcons name="bank-transfer-out" size={20} color="#D97706" />
                  <Text style={[styles.specialCardTitle, { color: "#92400E" }]}>تفاصيل السحب النقدي (OTP)</Text>
                </View>
                <View style={styles.detailsTable}>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>طريقة السحب:</Text>
                    <Text style={styles.tableValue}>سحب نقدي كاش عبر الوكيل بنظام OTP</Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>المبلغ المسحوب:</Text>
                    <Text style={[styles.tableValue, { color: "#E11D48", fontWeight: "bold" }]}>
                      -{money(transaction.amount, transaction.currency)}
                    </Text>
                  </View>
                  <View style={styles.tableRow}>
                    <Text style={styles.tableLabel}>الحالة:</Text>
                    <Text style={[styles.tableValue, { color: "#059669" }]}>تم الصرف والاستلام نقداً</Text>
                  </View>
                </View>
              </View>
            )}

            {/* GENERAL AUDIT & TIMESTAMP CARD */}
            <View style={styles.auditCard}>
              <View style={styles.tableRow}>
                <Text style={styles.tableLabel}>رقم المرجع / السند:</Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Text style={styles.refText}>{transaction.reference}</Text>
                  <Pressable onPress={() => copyToClipboard(transaction.reference, "ref")}>
                    <MaterialCommunityIcons
                      name={copiedKey === "ref" ? "check" : "content-copy"}
                      size={14}
                      color={copiedKey === "ref" ? "#059669" : COLORS.muted}
                    />
                  </Pressable>
                </View>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableLabel}>التاريخ والوقت:</Text>
                <Text style={styles.tableValue}>{transaction.subtitle}</Text>
              </View>
            </View>

            {/* ACTION BUTTONS */}
            <View style={styles.actionsRow}>
              <Pressable onPress={handleShareTransaction} style={styles.shareBtn}>
                <MaterialCommunityIcons name="share-variant-outline" size={18} color="#FFFFFF" />
                <Text style={styles.shareBtnText}>مشاركة الإشعار الرسمي</Text>
              </Pressable>

              <Pressable onPress={onClose} style={styles.doneBtn}>
                <Text style={styles.doneBtnText}>إغلاق</Text>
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
    backgroundColor: "rgba(15, 23, 42, 0.65)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 16,
    maxHeight: "92%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    paddingBottom: 12,
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  closeBtn: {
    padding: 6,
    backgroundColor: "#F1F5F9",
    borderRadius: 10,
  },
  heroBox: {
    alignItems: "center",
    marginVertical: 12,
  },
  txIconLarge: {
    width: 68,
    height: 68,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  txDetailAmount: {
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 4,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  txDetailTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.ink,
    marginBottom: 8,
    textAlign: "center",
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#CCFBF1",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  completedBadgeText: {
    color: "#0F766E",
    fontSize: 11,
    fontWeight: "bold",
  },
  specialCard: {
    backgroundColor: "#FFFBEB",
    borderWidth: 1.5,
    borderColor: "#FDE68A",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  specialCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  specialCardTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#B45309",
  },
  codeHighlightBox: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#FCD34D",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  codeHighlightLabel: {
    fontSize: 11,
    color: "#92400E",
    fontWeight: "600",
  },
  codeHighlightValue: {
    fontSize: 22,
    fontWeight: "900",
    color: "#B45309",
    letterSpacing: 2,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  copyPillBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#D97706",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 2,
  },
  copyPillBtnText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
  detailsCard: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  detailsCardHeader: {
    fontSize: 13,
    fontWeight: "bold",
    color: COLORS.ink,
    marginBottom: 10,
    textAlign: "right",
  },
  detailsTable: {
    gap: 10,
  },
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tableLabel: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "500",
  },
  tableValue: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.ink,
    textAlign: "right",
    maxWidth: "60%",
  },
  noteBox: {
    backgroundColor: "#FFFFFF",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginVertical: 4,
  },
  noteBoxText: {
    fontSize: 11,
    color: "#334155",
    lineHeight: 17,
    textAlign: "right",
  },
  auditCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    padding: 14,
    gap: 8,
    marginBottom: 18,
  },
  refText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#0F172A",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  shareBtn: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#0D9488",
    paddingVertical: 14,
    borderRadius: 14,
    shadowColor: "#0D9488",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  shareBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  doneBtn: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  doneBtnText: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: "bold",
  },
});
