import React from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Currency, currencyMeta, money } from "../../data";
import { ExchangePreview, Operation, OperationFormState } from "../../types";
import { COLORS } from "../../constants/theme";
import { CurrencySelector } from "../common/CurrencySelector";
import { BiometricService } from "../../services/biometricService";
import * as Haptics from "expo-haptics";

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
  const insets = useSafeAreaInsets();
  if (!operation) return null;

  const handleConfirmWithBiometrics = async () => {
    try {
      const isBiometricEnabled = await BiometricService.isBiometricLoginEnabled();
      if (isBiometricEnabled) {
        let opDesc = "العملية المالية";
        if (operation === "transfer") opDesc = `تحويل مبلغ ${form.amount || "0"} ${form.currency}`;
        else if (operation === "remittance") opDesc = `إرسال حوالة بمبلغ ${form.amount || "0"} ${form.currency}`;
        else if (operation === "exchange") opDesc = `صرف مبلغ ${form.amount || "0"} ${form.source}`;

        const auth = await BiometricService.authenticate(`تأكيد تنفيذ ${opDesc}`);
        if (!auth.success) {
          if (Platform.OS !== "web") {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          }
          return;
        }
      }
    } catch {
      // Continue to execution if biometrics not available
    }

    onExecute();
  };

  const getOperationInfo = () => {
    switch (operation) {
      case "transfer":
        return {
          title: "تحويل رصيد لمشترك",
          subtitle: "تحويل مالي فوري وآمن بين حسابات المحفظة برقم الهاتف",
          icon: "send-circle-outline",
          btnText: "تأكيد وإرسال التحويل",
        };
      case "remittance":
        return {
          title: "إصدار حوالة نقدية كاش",
          subtitle: "إصدار حوالة فورية بالاسم ورقم الهاتف تُستلم نقداً من أي وكيل",
          icon: "cash-fast",
          btnText: "تأكيد وإصدار الحوالة الكاش",
        };
      case "exchange":
        return {
          title: "مصارفة وتبديل العملات",
          subtitle: "صرف فوري بأسعار السوق المصرفية المعتمدة وتحديث مباشر للأرصدة",
          icon: "swap-horizontal-circle-outline",
          btnText: "تأكيد المصارفة والتبديل",
        };
      case "withdraw":
        return {
          title: "سحب نقدي لدى الوكيل (OTP)",
          subtitle: "سحب أموالك كاش عبر الوكلاء المعتمدين بنظام التحقق الثنائي",
          icon: "bank-transfer-out",
          btnText: "حسناً، فهمت الآلية",
        };
      default:
        return {
          title: "عملية مصرفية",
          subtitle: "تنفيذ العملية المالية عبر المنظومة",
          icon: "wallet-outline",
          btnText: "تأكيد العملية",
        };
    }
  };

  const opInfo = getOperationInfo();

  return (
    <Modal visible={!!operation} animationType="slide" presentationStyle="fullScreen">
      <View style={[styles.fullScreenContainer, { paddingTop: Math.max(insets.top, Platform.OS === "android" ? 24 : 12) }]}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

        {/* FULL SCREEN TOP APP BAR */}
        <View style={styles.topAppBar}>
          <Pressable onPress={onClose} style={styles.backBtn} hitSlop={12}>
            <MaterialCommunityIcons name="arrow-right" size={24} color={COLORS.ink} />
          </Pressable>

          <View style={styles.topAppBarCenter}>
            <Text style={styles.topAppBarTitle}>{opInfo.title}</Text>
          </View>

          <Pressable onPress={onClose} style={styles.closeIconBtn} hitSlop={12}>
            <MaterialCommunityIcons name="close" size={22} color={COLORS.muted} />
          </Pressable>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
            keyboardShouldPersistTaps="handled"
          >
            {/* HERO OPERATION BANNER */}
            <View style={styles.heroBanner}>
              <View style={styles.heroIconCircle}>
                <MaterialCommunityIcons name={opInfo.icon as any} size={28} color="#0D9488" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.heroBannerTitle}>{opInfo.title}</Text>
                <Text style={styles.heroBannerSub}>{opInfo.subtitle}</Text>
              </View>
            </View>

            {/* 1. P2P TRANSFER FORM */}
            {operation === "transfer" && (
              <View style={styles.formCard}>
                <Text style={styles.sectionHeaderTitle}>بيانات التحويل المالي</Text>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>رقم هاتف المشترك المستلم *</Text>
                  <View style={styles.inputWrapper}>
                    <MaterialCommunityIcons name="phone-outline" size={20} color={COLORS.muted} style={styles.inputIcon} />
                    <TextInput
                      placeholder="مثال: 777222333"
                      placeholderTextColor="#94A3B8"
                      value={form.recipientPhone}
                      onChangeText={(val) => onUpdateForm("recipientPhone", val)}
                      keyboardType="phone-pad"
                      style={styles.textInput}
                    />
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>اختيار عملة التحويل</Text>
                  <CurrencySelector
                    selected={form.currency}
                    onSelect={(c) => onUpdateForm("currency", c)}
                  />
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>المبلغ المراد تحويله *</Text>
                  <View style={styles.inputWrapper}>
                    <Text style={styles.currencySymbolBadge}>{currencyMeta[form.currency].symbol}</Text>
                    <TextInput
                      placeholder="0.00"
                      placeholderTextColor="#94A3B8"
                      value={form.amount}
                      onChangeText={(val) => onUpdateForm("amount", val)}
                      keyboardType="numeric"
                      style={[styles.textInput, styles.amountInput]}
                    />
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>ملاحظات / بيان التحويل (اختياري)</Text>
                  <View style={styles.inputWrapper}>
                    <MaterialCommunityIcons name="note-text-outline" size={20} color={COLORS.muted} style={styles.inputIcon} />
                    <TextInput
                      placeholder="سداد فاتورة، عيدية، إيجار..."
                      placeholderTextColor="#94A3B8"
                      value={form.note}
                      onChangeText={(val) => onUpdateForm("note", val)}
                      style={styles.textInput}
                    />
                  </View>
                </View>
              </View>
            )}

            {/* 2. CASH REMITTANCE FORM */}
            {operation === "remittance" && (
              <View style={styles.formCard}>
                <Text style={styles.sectionHeaderTitle}>بيانات مستلم الحوالة النقدية</Text>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>اسم المستلم الرباعي (مطابق للهوية الرسمية) *</Text>
                  <View style={styles.inputWrapper}>
                    <MaterialCommunityIcons name="account-outline" size={20} color={COLORS.muted} style={styles.inputIcon} />
                    <TextInput
                      placeholder="مثال: سالم عبد الله أحمد باوزير"
                      placeholderTextColor="#94A3B8"
                      value={form.recipientName}
                      onChangeText={(val) => onUpdateForm("recipientName", val)}
                      style={styles.textInput}
                    />
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>رقم هاتف المستلم *</Text>
                  <View style={styles.inputWrapper}>
                    <MaterialCommunityIcons name="phone-outline" size={20} color={COLORS.muted} style={styles.inputIcon} />
                    <TextInput
                      placeholder="مثال: 771234567"
                      placeholderTextColor="#94A3B8"
                      value={form.recipientPhone}
                      onChangeText={(val) => onUpdateForm("recipientPhone", val)}
                      keyboardType="phone-pad"
                      style={styles.textInput}
                    />
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>عملة الحوالة النقدية</Text>
                  <CurrencySelector
                    selected={form.currency}
                    onSelect={(c) => onUpdateForm("currency", c)}
                  />
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>مبلغ الحوالة *</Text>
                  <View style={styles.inputWrapper}>
                    <Text style={styles.currencySymbolBadge}>{currencyMeta[form.currency].symbol}</Text>
                    <TextInput
                      placeholder="0.00"
                      placeholderTextColor="#94A3B8"
                      value={form.amount}
                      onChangeText={(val) => onUpdateForm("amount", val)}
                      keyboardType="numeric"
                      style={[styles.textInput, styles.amountInput]}
                    />
                  </View>
                </View>
              </View>
            )}

            {/* 3. CURRENCY EXCHANGE FORM */}
            {operation === "exchange" && (
              <View style={styles.formCard}>
                <Text style={styles.sectionHeaderTitle}>بيانات مصارفة العملات</Text>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>العملة المخصومة (من رصيدك)</Text>
                  <CurrencySelector
                    selected={form.source}
                    disabledCurrency={form.target}
                    onSelect={(c) => {
                      if (c === form.target) {
                        onUpdateForm("target", form.source);
                      }
                      onUpdateForm("source", c);
                    }}
                  />
                </View>

                <View style={styles.swapRow}>
                  <Pressable
                    onPress={() => {
                      const temp = form.source;
                      onUpdateForm("source", form.target);
                      onUpdateForm("target", temp);
                    }}
                    style={styles.swapCircleBtn}
                  >
                    <MaterialCommunityIcons name="swap-vertical" size={24} color="#0D9488" />
                  </Pressable>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>العملة المضافة (إلى رصيدك)</Text>
                  <CurrencySelector
                    selected={form.target}
                    disabledCurrency={form.source}
                    onSelect={(c) => {
                      if (c === form.source) {
                        onUpdateForm("source", form.target);
                      }
                      onUpdateForm("target", c);
                    }}
                  />
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.inputLabel}>المبلغ المراد صرفه ({form.source}) *</Text>
                  <View style={styles.inputWrapper}>
                    <Text style={styles.currencySymbolBadge}>{currencyMeta[form.source].symbol}</Text>
                    <TextInput
                      placeholder="0.00"
                      placeholderTextColor="#94A3B8"
                      value={form.amount}
                      onChangeText={(val) => onUpdateForm("amount", val)}
                      keyboardType="numeric"
                      style={[styles.textInput, styles.amountInput]}
                    />
                  </View>
                </View>

                {exchangePreview && (
                  <View style={styles.previewSummaryCard}>
                    <View style={styles.previewRow}>
                      <Text style={styles.previewLabel}>سعر الصرف المعتمد:</Text>
                      <Text style={styles.previewVal}>
                        1 {currencyMeta[form.source].symbol} = {exchangePreview.rate} {currencyMeta[form.target].symbol}
                      </Text>
                    </View>
                    <View style={styles.previewRow}>
                      <Text style={styles.previewLabel}>رسوم المصارفة:</Text>
                      <View style={styles.freeFeeBadge}>
                        <Text style={styles.freeFeeText}>مجاناً 0% (بدون رسوم)</Text>
                      </View>
                    </View>
                    <View style={[styles.previewRow, { borderTopWidth: 1, borderTopColor: "#CCFBF1", paddingTop: 8, marginTop: 4 }]}>
                      <Text style={styles.previewNetLabel}>المبلغ الصافي المستلم:</Text>
                      <Text style={styles.previewNetVal}>{money(exchangePreview.netReceived, form.target)}</Text>
                    </View>
                  </View>
                )}
              </View>
            )}

            {/* 4. WITHDRAW GUIDE */}
            {operation === "withdraw" && (
              <View style={styles.formCard}>
                <View style={styles.withdrawGuideBox}>
                  <View style={styles.withdrawIconBadge}>
                    <MaterialCommunityIcons name="storefront-outline" size={36} color="#0D9488" />
                  </View>
                  <Text style={styles.withdrawTitle}>آلية السحب النقدي لدى الوكيل المعتمد</Text>
                  <Text style={styles.withdrawSubtitle}>
                    لحماية أموالك، تتم عملية السحب النقدي بنظام الأمان والتحقق الثنائي (Two-Step OTP Verification):
                  </Text>
                </View>

                <View style={styles.stepsList}>
                  <View style={styles.stepItem}>
                    <View style={styles.stepNumberBadge}><Text style={styles.stepNumberText}>1</Text></View>
                    <Text style={styles.stepText}>توجّه لأي وكيل معتمد أو نقطة صرافة تابعة لمنظومة وافي.</Text>
                  </View>
                  <View style={styles.stepItem}>
                    <View style={styles.stepNumberBadge}><Text style={styles.stepNumberText}>2</Text></View>
                    <Text style={styles.stepText}>يطلب الوكيل سحب المبلغ المالي من حسابك عبر بوابته الرسمية.</Text>
                  </View>
                  <View style={styles.stepItem}>
                    <View style={styles.stepNumberBadge}><Text style={styles.stepNumberText}>3</Text></View>
                    <Text style={styles.stepText}>يصلك فوراً كود تحقق OTP مؤقت في إشعارات التطبيق صالح لمدة 5 دقائق.</Text>
                  </View>
                  <View style={styles.stepItem}>
                    <View style={styles.stepNumberBadge}><Text style={styles.stepNumberText}>4</Text></View>
                    <Text style={styles.stepText}>زوّد الوكيل بكود الـ OTP لتأكيد العملية واستلام المبلغ نقداً فوراً.</Text>
                  </View>
                </View>
              </View>
            )}

            {/* Security Guarantee Pill */}
            <View style={styles.securityPill}>
              <MaterialCommunityIcons name="shield-check-outline" size={16} color="#0D9488" />
              <Text style={styles.securityPillText}>جميع العمليات مشفرة ومحمية بمعايير الأمان المصرفي</Text>
            </View>
          </ScrollView>

          {/* FIXED BOTTOM ACTION BAR */}
          <View style={[styles.bottomActionBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
            <Pressable
              onPress={operation === "withdraw" ? onClose : handleConfirmWithBiometrics}
              disabled={executing}
              style={[styles.confirmBtn, executing && { opacity: 0.7 }]}
            >
              {executing ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Text style={styles.confirmBtnText}>{opInfo.btnText}</Text>
                  <MaterialCommunityIcons
                    name={operation === "withdraw" ? "check" : "arrow-left"}
                    size={20}
                    color="#FFFFFF"
                    style={{ marginRight: 8 }}
                  />
                </>
              )}
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  topAppBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  backBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
  },
  topAppBarCenter: {
    flex: 1,
    alignItems: "center",
  },
  topAppBarTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  closeIconBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
  },
  scrollContent: {
    padding: 16,
  },
  heroBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 18,
    marginBottom: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  heroIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#CCFBF1",
    justifyContent: "center",
    alignItems: "center",
  },
  heroBannerTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.ink,
    marginBottom: 3,
    textAlign: "right",
  },
  heroBannerSub: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 18,
    textAlign: "right",
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    gap: 16,
  },
  sectionHeaderTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.ink,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    paddingBottom: 10,
    textAlign: "right",
  },
  fieldBlock: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.inkSoft,
    textAlign: "right",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  inputIcon: {
    marginLeft: 8,
  },
  currencySymbolBadge: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#0D9488",
    marginLeft: 8,
    backgroundColor: "#CCFBF1",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  textInput: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 14,
    color: COLORS.ink,
    textAlign: "right",
  },
  amountInput: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0D9488",
  },
  swapRow: {
    alignItems: "center",
    marginVertical: -6,
  },
  swapCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#CCFBF1",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  previewSummaryCard: {
    backgroundColor: "#F0FDFA",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#99F6E4",
    gap: 6,
  },
  previewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  previewLabel: {
    fontSize: 12,
    color: "#0F766E",
    fontWeight: "600",
  },
  previewVal: {
    fontSize: 12,
    color: "#0F766E",
    fontWeight: "bold",
  },
  previewNetLabel: {
    fontSize: 13,
    color: "#115E59",
    fontWeight: "bold",
  },
  previewNetVal: {
    fontSize: 15,
    color: "#0D9488",
    fontWeight: "900",
  },
  freeFeeBadge: {
    backgroundColor: "#CCFBF1",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  freeFeeText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#0F766E",
  },
  withdrawGuideBox: {
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  withdrawIconBadge: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: "#CCFBF1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  withdrawTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "center",
  },
  withdrawSubtitle: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 18,
  },
  stepsList: {
    gap: 12,
    marginTop: 8,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "#F8FAFC",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  stepNumberBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#0D9488",
    justifyContent: "center",
    alignItems: "center",
  },
  stepNumberText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  stepText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.inkSoft,
    lineHeight: 19,
    textAlign: "right",
  },
  securityPill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 18,
  },
  securityPillText: {
    fontSize: 11,
    color: "#64748B",
    fontWeight: "500",
  },
  bottomActionBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 8,
  },
  confirmBtn: {
    flexDirection: "row",
    backgroundColor: "#0D9488",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0D9488",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 4,
  },
  confirmBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});
