import React from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Currency, currencyMeta, money } from "../../data";
import { ExchangePreview, Operation, OperationFormState } from "../../types";
import { COLORS } from "../../constants/theme";
import { CurrencySelector } from "../common/CurrencySelector";

interface OperationsModalProps {
  operation: Operation;
  form: OperationFormState;
  executing: boolean;
  exchangePreview: ExchangePreview;
  onClose: () => void;
  onUpdateForm: (key: keyof OperationFormState, value: string | Currency) => void;
  onExecute: () => void;
}

export function OperationsModal({
  operation,
  form,
  executing,
  exchangePreview,
  onClose,
  onUpdateForm,
  onExecute,
}: OperationsModalProps) {
  if (!operation) return null;

  return (
    <Modal visible={!!operation} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.modalOverlay}
      >
        <View style={styles.modalContent}>
          {/* Modal Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {operation === "transfer" && "تحويل رصيد لمشترك"}
              {operation === "remittance" && "إصدار حوالة نقدية كاش"}
              {operation === "exchange" && "مصارفة وتبديل العملات"}
              {operation === "withdraw" && "سحب نقدي عبر الوكيل (OTP)"}
            </Text>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <MaterialCommunityIcons name="close" size={22} color={COLORS.muted} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 420 }}>
            {/* 1. P2P TRANSFER FORM */}
            {operation === "transfer" && (
              <View style={styles.formContainer}>
                <Text style={styles.inputLabel}>رقم هاتف المشترك المستلم *</Text>
                <TextInput
                  placeholder="مثال: 777222333"
                  value={form.recipientPhone}
                  onChangeText={(val) => onUpdateForm("recipientPhone", val)}
                  keyboardType="phone-pad"
                  style={styles.textInput}
                />

                <Text style={styles.inputLabel}>اختيار عملة التحويل</Text>
                <CurrencySelector
                  selected={form.currency}
                  onSelect={(c) => onUpdateForm("currency", c)}
                />

                <Text style={styles.inputLabel}>المبلغ المراد تحويله *</Text>
                <TextInput
                  placeholder="0.00"
                  value={form.amount}
                  onChangeText={(val) => onUpdateForm("amount", val)}
                  keyboardType="numeric"
                  style={[styles.textInput, { fontSize: 18, fontWeight: "bold" }]}
                />

                <Text style={styles.inputLabel}>ملاحظات / بيان التحويل (اختياري)</Text>
                <TextInput
                  placeholder="سداد فاتورة، عيدية، إيجار..."
                  value={form.note}
                  onChangeText={(val) => onUpdateForm("note", val)}
                  style={styles.textInput}
                />
              </View>
            )}

            {/* 2. CASH REMITTANCE FORM */}
            {operation === "remittance" && (
              <View style={styles.formContainer}>
                <Text style={styles.inputLabel}>اسم المستلم الرباعي (كما بالهوية) *</Text>
                <TextInput
                  placeholder="مثال: سالم عبد الله أحمد باوزير"
                  value={form.recipientName}
                  onChangeText={(val) => onUpdateForm("recipientName", val)}
                  style={styles.textInput}
                />

                <Text style={styles.inputLabel}>رقم هاتف المستلم *</Text>
                <TextInput
                  placeholder="مثال: 771234567"
                  value={form.recipientPhone}
                  onChangeText={(val) => onUpdateForm("recipientPhone", val)}
                  keyboardType="phone-pad"
                  style={styles.textInput}
                />

                <Text style={styles.inputLabel}>عملة الحوالة النقدية</Text>
                <CurrencySelector
                  selected={form.currency}
                  onSelect={(c) => onUpdateForm("currency", c)}
                />

                <Text style={styles.inputLabel}>مبلغ الحوالة *</Text>
                <TextInput
                  placeholder="0.00"
                  value={form.amount}
                  onChangeText={(val) => onUpdateForm("amount", val)}
                  keyboardType="numeric"
                  style={[styles.textInput, { fontSize: 18, fontWeight: "bold" }]}
                />
              </View>
            )}

            {/* 3. CURRENCY EXCHANGE FORM */}
            {operation === "exchange" && (
              <View style={styles.formContainer}>
                <Text style={styles.inputLabel}>العملة المخصومة (من)</Text>
                <CurrencySelector
                  selected={form.source}
                  onSelect={(c) => onUpdateForm("source", c)}
                />

                <View style={styles.swapIconRow}>
                  <Pressable
                    onPress={() => {
                      const temp = form.source;
                      onUpdateForm("source", form.target);
                      onUpdateForm("target", temp);
                    }}
                    style={styles.swapBtn}
                  >
                    <MaterialCommunityIcons name="swap-vertical" size={24} color={COLORS.primary} />
                  </Pressable>
                </View>

                <Text style={styles.inputLabel}>العملة المضافة (إلى)</Text>
                <CurrencySelector
                  selected={form.target}
                  onSelect={(c) => onUpdateForm("target", c)}
                />

                <Text style={styles.inputLabel}>المبلغ المراد صرفه ({form.source}) *</Text>
                <TextInput
                  placeholder="0.00"
                  value={form.amount}
                  onChangeText={(val) => onUpdateForm("amount", val)}
                  keyboardType="numeric"
                  style={[styles.textInput, { fontSize: 18, fontWeight: "bold" }]}
                />

                {exchangePreview && (
                  <View style={styles.previewBox}>
                    <Text style={styles.previewRate}>
                      سعر الصرف: 1 {currencyMeta[form.source].symbol} = {exchangePreview.rate}{" "}
                      {currencyMeta[form.target].symbol}
                    </Text>
                    <Text style={styles.previewNet}>
                      المبلغ الصافي المستلم: {money(exchangePreview.netReceived, form.target)}
                    </Text>
                  </View>
                )}
              </View>
            )}

            {/* 4. WITHDRAW GUIDE */}
            {operation === "withdraw" && (
              <View style={styles.withdrawGuide}>
                <MaterialCommunityIcons name="store-outline" size={36} color="#8D5A2B" />
                <Text style={styles.withdrawTitle}>آلية السحب النقدي لدى الوكيل المعتمد</Text>
                <Text style={styles.withdrawText}>
                  1. توجّه لأي وكيل معتمد أو نقطة صرافة تابعة للمنظومة.{"\n"}
                  2. يطلب الوكيل سحب المبلغ المالي من حسابك عبر بوابته.{"\n"}
                  3. يصلك فوراً كود تحقق OTP في صندوق الإشعارات.{"\n"}
                  4. زوّد الوكيل بكود الـ OTP لاستلام المبلغ نقداً فوراً.
                </Text>
              </View>
            )}
          </ScrollView>

          {/* Modal Bottom Execution Button */}
          {operation !== "withdraw" ? (
            <Pressable
              onPress={onExecute}
              disabled={executing}
              style={[styles.primaryBtn, { marginTop: 16 }, executing && { opacity: 0.7 }]}
            >
              {executing ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.primaryBtnText}>تأكيد وتنفيذ العملية</Text>
              )}
            </Pressable>
          ) : (
            <Pressable onPress={onClose} style={[styles.primaryBtn, { marginTop: 16 }]}>
              <Text style={styles.primaryBtnText}>حسناً، فهمت</Text>
            </Pressable>
          )}
        </View>
      </KeyboardAvoidingView>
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
  formContainer: {
    gap: 10,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.inkSoft,
    textAlign: "right",
    marginTop: 6,
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.ink,
    textAlign: "right",
  },
  swapIconRow: {
    alignItems: "center",
    marginVertical: 4,
  },
  swapBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  previewBox: {
    backgroundColor: COLORS.primaryLight,
    padding: 12,
    borderRadius: 12,
    gap: 4,
    marginTop: 8,
  },
  previewRate: {
    fontSize: 11,
    color: COLORS.primaryDark,
    fontWeight: "600",
    textAlign: "right",
  },
  previewNet: {
    fontSize: 13,
    color: COLORS.primaryDark,
    fontWeight: "bold",
    textAlign: "right",
  },
  withdrawGuide: {
    alignItems: "center",
    padding: 16,
    gap: 8,
  },
  withdrawTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "center",
  },
  withdrawText: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 22,
    textAlign: "right",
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
