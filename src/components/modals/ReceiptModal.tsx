import React from "react";
import { Modal, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { money } from "../../data";
import { Receipt } from "../../types";
import { COLORS } from "../../constants/theme";

interface ReceiptModalProps {
  receipt: Receipt;
  onClose: () => void;
}

export function ReceiptModal({ receipt, onClose }: ReceiptModalProps) {
  if (!receipt) return null;

  const copyText = async (text: string, label: string) => {
    await Clipboard.setStringAsync(text);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleShareReceipt = async () => {
    let text = `🧾 *سند حوالة نقدية كاش - محفظتي*\n-----------------------------------\n`;
    text += `📌 *الحالة:* ${receipt.status || "جاهزة للصرف والمطالبة"}\n`;
    text += `💰 *المبلغ:* ${money(receipt.amount, receipt.currency)}\n`;
    if (receipt.fee !== undefined) {
      text += `💳 *رسوم الحوالة:* ${money(receipt.fee, receipt.currency)}\n`;
    }
    text += `🔢 *رقم الحوالة:* ${receipt.reference}\n`;
    if (receipt.pinCode) {
      text += `🔑 *الرمز السري للصرف (PIN):* ${receipt.pinCode}\n`;
    }
    text += `-----------------------------------\n`;
    if (receipt.senderName) {
      text += `👤 *المرسل:* ${receipt.senderName}\n`;
    }
    if (receipt.senderPhone) {
      text += `📱 *هاتف المرسل:* ${receipt.senderPhone}\n`;
    }
    if (receipt.recipient) {
      text += `👤 *المستلم:* ${receipt.recipient}\n`;
    }
    if (receipt.recipientPhone) {
      text += `📱 *هاتف المستلم:* ${receipt.recipientPhone}\n`;
    }
    text += `⏰ *التاريخ والوقت:* ${receipt.dateTime || new Date().toLocaleString("ar-SA")}\n`;
    text += `-----------------------------------\n`;
    text += `💡 *ملاحظة للمستلم:* يرجى إبراز الهوية الشخصية ورقم الحوالة والرمز السري (PIN) لأي وكيل معتمد لاستلام المبلغ نقداً.`;

    try {
      await Share.share({ message: text });
    } catch (e) {
      console.warn("Share error:", e);
    }
  };

  return (
    <Modal visible={!!receipt} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.receiptCard}>
          {/* Top Success Badge */}
          <View style={styles.receiptCheck}>
            <MaterialCommunityIcons name="check-bold" size={26} color="#FFFFFF" />
          </View>
          <Text style={styles.receiptTitle}>{receipt.title}</Text>
          <Text style={styles.receiptAmount}>{money(receipt.amount, receipt.currency)}</Text>

          <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
            {/* 1. Remittance Reference & PIN Box */}
            <View style={styles.voucherBox}>
              <View style={styles.voucherRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.voucherLabel}>رقم الحوالة المرجعي:</Text>
                  <Text style={styles.voucherValueMono}>{receipt.reference}</Text>
                </View>
                <Pressable
                  onPress={() => copyText(receipt.reference, "رقم الحوالة")}
                  style={styles.copyPill}
                >
                  <MaterialCommunityIcons name="content-copy" size={14} color={COLORS.primary} />
                  <Text style={styles.copyPillText}>نسخ</Text>
                </Pressable>
              </View>

              {receipt.pinCode && (
                <View style={[styles.voucherRow, styles.pinRow]}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.pinLabel}>الرمز السري للصرف (PIN Code):</Text>
                    <Text style={styles.pinValue}>{receipt.pinCode}</Text>
                  </View>
                  <Pressable
                    onPress={() => copyText(receipt.pinCode!, "الرمز السري")}
                    style={styles.copyPinPill}
                  >
                    <MaterialCommunityIcons name="content-copy" size={14} color="#FFFFFF" />
                    <Text style={styles.copyPinPillText}>نسخ PIN</Text>
                  </Pressable>
                </View>
              )}
            </View>

            {/* 2. Sender & Recipient Details (Only for Transfer / Remittance) */}
            {receipt.recipient ? (
              <View style={styles.detailsGroup}>
                <Text style={styles.sectionHeading}>بيانات أطراف العملية</Text>

                {receipt.senderName && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>المرسل:</Text>
                    <Text style={styles.detailValBold}>{receipt.senderName}</Text>
                  </View>
                )}

                {receipt.senderPhone && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>هاتف المرسل:</Text>
                    <Text style={styles.detailVal}>{receipt.senderPhone}</Text>
                  </View>
                )}

                <View style={styles.divider} />

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>المستلم الرباعي:</Text>
                  <Text style={styles.detailValBold}>{receipt.recipient}</Text>
                </View>

                {receipt.recipientPhone && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>هاتف المستلم:</Text>
                    <Text style={styles.detailVal}>{receipt.recipientPhone}</Text>
                  </View>
                )}
              </View>
            ) : receipt.note ? (
              <View style={styles.detailsGroup}>
                <Text style={styles.sectionHeading}>تفاصيل المصارفة وتحديث الرصيد</Text>
                <Text style={styles.exchangeNoteText}>{receipt.note}</Text>
              </View>
            ) : null}

            {/* 3. Financial & Time Details */}
            <View style={styles.detailsGroup}>
              <Text style={styles.sectionHeading}>التفاصيل المالية والتوثيق</Text>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>المبلغ الصافي:</Text>
                <Text style={styles.detailVal}>{money(receipt.amount, receipt.currency)}</Text>
              </View>

              {receipt.fee !== undefined && receipt.recipient && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>رسوم الحوالة:</Text>
                  <Text style={styles.detailVal}>{money(receipt.fee, receipt.currency)}</Text>
                </View>
              )}

              {receipt.rate && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>رسوم المصارفة:</Text>
                  <Text style={[styles.detailVal, { color: "#0D9488", fontWeight: "bold" }]}>
                    مجاناً 0% (بدون رسوم)
                  </Text>
                </View>
              )}

              {receipt.rate && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>سعر الصرف:</Text>
                  <Text style={styles.detailVal}>{receipt.rate}</Text>
                </View>
              )}

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>التاريخ والوقت:</Text>
                <Text style={styles.detailVal}>
                  {receipt.dateTime || new Date().toLocaleString("ar-SA")}
                </Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>حالة السند:</Text>
                <View style={styles.statusPill}>
                  <Text style={styles.statusPillText}>{receipt.status || "معتمدة وموثقة"}</Text>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.actionButtonsRow}>
            <Pressable onPress={handleShareReceipt} style={[styles.actionBtn, styles.shareBtn]}>
              <MaterialCommunityIcons name="share-variant-outline" size={18} color="#FFFFFF" />
              <Text style={styles.actionBtnText}>مشاركة السند (WhatsApp)</Text>
            </Pressable>
            <Pressable onPress={onClose} style={[styles.actionBtn, styles.closeBtn]}>
              <Text style={styles.actionBtnText}>إغلاق</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.65)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  receiptCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    width: "100%",
    maxWidth: 400,
    maxHeight: "88%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  receiptCheck: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.accent,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  receiptTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "center",
  },
  receiptAmount: {
    fontSize: 24,
    fontWeight: "900",
    color: COLORS.accent,
    marginVertical: 4,
  },
  scrollArea: {
    width: "100%",
    marginVertical: 10,
  },
  voucherBox: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    gap: 8,
    marginBottom: 12,
  },
  voucherRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  voucherLabel: {
    fontSize: 11,
    color: COLORS.muted,
    textAlign: "right",
  },
  voucherValueMono: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.ink,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    textAlign: "right",
    marginTop: 2,
    letterSpacing: 1,
  },
  copyPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.primaryLight,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  copyPillText: {
    color: COLORS.primaryDark,
    fontSize: 11,
    fontWeight: "bold",
  },
  pinRow: {
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#FDE68A",
    borderRadius: 10,
    padding: 10,
    marginTop: 4,
  },
  pinLabel: {
    fontSize: 11,
    color: "#92400E",
    fontWeight: "bold",
    textAlign: "right",
  },
  pinValue: {
    fontSize: 18,
    fontWeight: "900",
    color: "#B45309",
    letterSpacing: 3,
    textAlign: "right",
    marginTop: 2,
  },
  copyPinPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.amber,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  copyPinPillText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
  detailsGroup: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    gap: 8,
    marginBottom: 10,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 6,
    marginBottom: 2,
    textAlign: "right",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 11,
    color: COLORS.muted,
  },
  detailVal: {
    fontSize: 12,
    color: COLORS.ink,
  },
  detailValBold: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 2,
  },
  statusPill: {
    backgroundColor: COLORS.accentSoft,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  statusPillText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: "bold",
  },
  actionButtonsRow: {
    flexDirection: "row",
    gap: 8,
    width: "100%",
    marginTop: 8,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  shareBtn: {
    backgroundColor: COLORS.blue,
  },
  closeBtn: {
    backgroundColor: COLORS.ink,
  },
  actionBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  exchangeNoteText: {
    fontSize: 12,
    color: "#0F766E",
    fontWeight: "600",
    lineHeight: 18,
    textAlign: "right",
  },
});
