import React, { useEffect, useRef, useState } from "react";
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
import * as Haptics from "expo-haptics";
import { AuthService } from "../../services/authService";
import { SoundService } from "../../services/soundService";
import { COLORS } from "../../constants/theme";

interface ForgotPasswordModalProps {
  visible: boolean;
  initialIdentifier?: string;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function ForgotPasswordModal({
  visible,
  initialIdentifier = "",
  onClose,
  onSuccess,
}: ForgotPasswordModalProps) {
  // Step 1: Request OTP ("request") | Step 2: Verify OTP & Set New Password ("reset")
  const [step, setStep] = useState<"request" | "reset">("request");

  // Step 1 States
  const [identifier, setIdentifier] = useState("");
  const [requestLoading, setRequestLoading] = useState(false);
  const [targetEmail, setTargetEmail] = useState("");

  // Step 2 States
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(60);

  // Status Banners
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const otpInputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (!visible) return;

    setStep("request");
    setIdentifier(initialIdentifier.trim());
    setTargetEmail("");
    setOtp(["", "", "", "", "", ""]);
    setNewPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setErrorMsg(null);
    setSuccessMsg(null);
    setTimer(60);
  }, [visible, initialIdentifier]);

  // Countdown timer for resending OTP
  useEffect(() => {
    if (!visible || step !== "reset") return;

    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [visible, step]);

  const haptic = (type: "light" | "success" | "error" = "light") => {
    if (Platform.OS !== "web") {
      if (type === "success") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else if (type === "error") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
  };

  // Step 1: Request Password Reset OTP
  const handleRequestOtp = async () => {
    const cleanId = identifier.trim();
    if (!cleanId) {
      haptic("error");
      setErrorMsg("يرجى إدخال البريد الإلكتروني أو رقم الهاتف المسجل.");
      return;
    }

    try {
      setRequestLoading(true);
      setErrorMsg(null);
      setSuccessMsg(null);

      const res = await AuthService.forgotPassword(cleanId);

      haptic("success");
      SoundService.playSuccess();
      setTargetEmail(res.data?.email || cleanId);
      setSuccessMsg(res.message || "تم إرسال رمز استعادة كلمة المرور بنجاح.");
      setTimer(60);

      setTimeout(() => {
        setStep("reset");
        setSuccessMsg(null);
        setTimeout(() => {
          otpInputRefs.current[0]?.focus();
        }, 300);
      }, 900);
    } catch (err: any) {
      haptic("error");
      setErrorMsg(err.message || "تعذر إرسال رمز التحقق، يرجى التأكد من البيانات والمحاولة مجدداً.");
    } finally {
      setRequestLoading(false);
    }
  };

  // Step 2 OTP Input handling
  const handleOtpChange = (text: string, index: number) => {
    setErrorMsg(null);
    const cleanText = text.replace(/[^0-9]/g, "");

    // Paste handling
    if (cleanText.length >= 6) {
      const digits = cleanText.slice(0, 6).split("");
      setOtp(digits);
      otpInputRefs.current[5]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = cleanText.slice(-1);
    setOtp(newOtp);

    if (cleanText && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    if (timer > 0 || resending) return;

    try {
      setResending(true);
      setErrorMsg(null);
      await AuthService.forgotPassword(targetEmail || identifier.trim());
      setTimer(60);
      haptic("success");
      setSuccessMsg("تم إرسال رمز تحقق جديد إلى بريدك الإلكتروني ✉️");
      setOtp(["", "", "", "", "", ""]);
      otpInputRefs.current[0]?.focus();
    } catch (err: any) {
      haptic("error");
      setErrorMsg(err.message || "تعذر إعادة إرسال الرمز، حاول لاحقاً.");
    } finally {
      setResending(false);
    }
  };

  // Step 2: Confirm OTP & Reset Password
  const handleResetPassword = async () => {
    const fullOtp = otp.join("").trim();
    if (fullOtp.length < 6) {
      haptic("error");
      setErrorMsg("يرجى إدخال رمز التحقق المكون من 6 أرقام كاملاً.");
      return;
    }
    if (!newPassword) {
      haptic("error");
      setErrorMsg("يرجى إدخال كلمة المرور الجديدة.");
      return;
    }
    if (newPassword.length < 6) {
      haptic("error");
      setErrorMsg("يجب ألا تقل كلمة المرور عن 6 أحرف أو أرقام.");
      return;
    }
    if (newPassword !== confirmPassword) {
      haptic("error");
      setErrorMsg("تأكيد كلمة المرور غير متطابق مع كلمة المرور الجديدة.");
      return;
    }

    try {
      setResetLoading(true);
      setErrorMsg(null);

      const res = await AuthService.resetPassword({
        identifier: targetEmail || identifier.trim(),
        otp: fullOtp,
        password: newPassword,
      });

      haptic("success");
      SoundService.playSuccess();
      setSuccessMsg(res.message || "تم إعادة تعيين كلمة المرور بنجاح!");

      setTimeout(() => {
        onSuccess("تم إعادة تعيين كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة.");
      }, 1200);
    } catch (err: any) {
      haptic("error");
      setErrorMsg(err.message || "فشل تعيين كلمة المرور، تأكد من صحة الرمز.");
    } finally {
      setResetLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.overlay}
      >
        <ScrollView
          contentContainerStyle={styles.scrollWrapper}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            {/* Header Icon */}
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                name={step === "request" ? "lock-reset" : "shield-key-outline"}
                size={38}
                color={COLORS.primary}
              />
            </View>

            {/* Title & Subtitle */}
            <Text style={styles.title}>
              {step === "request" ? "استعادة كلمة المرور" : "تعيين كلمة المرور الجديدة"}
            </Text>
            <Text style={styles.subtitle}>
              {step === "request"
                ? "أدخل بريدك الإلكتروني أو رقم هاتفك المسجل وسنرسل لك رمز أمان فوري (OTP) لاستعادة حسابك."
                : `أدخل رمز التحقق (OTP) المرسل إلى:\n${targetEmail || identifier} وكلمة المرور الجديدة.`}
            </Text>

            {/* STEP 1: REQUEST OTP FORM */}
            {step === "request" && (
              <View style={styles.formSection}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>البريد الإلكتروني أو رقم الهاتف</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      placeholder="user@wafipay.com أو 777123456"
                      placeholderTextColor="#94A3B8"
                      value={identifier}
                      onChangeText={(t) => {
                        setIdentifier(t);
                        setErrorMsg(null);
                      }}
                      autoCapitalize="none"
                      keyboardType={identifier.includes("@") ? "email-address" : "default"}
                      style={styles.textInput}
                    />
                    <MaterialCommunityIcons
                      name={identifier.includes("@") ? "email-outline" : "account-outline"}
                      size={20}
                      color={COLORS.primary}
                    />
                  </View>
                </View>

                {errorMsg && (
                  <View style={styles.errorBanner}>
                    <MaterialCommunityIcons name="alert-circle" size={16} color={COLORS.rose} />
                    <Text style={styles.errorText}>{errorMsg}</Text>
                  </View>
                )}

                {successMsg && (
                  <View style={styles.successBanner}>
                    <MaterialCommunityIcons name="check-circle" size={16} color={COLORS.primary} />
                    <Text style={styles.successText}>{successMsg}</Text>
                  </View>
                )}

                <Pressable
                  onPress={handleRequestOtp}
                  disabled={requestLoading || !identifier.trim()}
                  style={[
                    styles.primaryBtn,
                    (requestLoading || !identifier.trim()) && styles.btnDisabled,
                  ]}
                >
                  {requestLoading ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <Text style={styles.primaryBtnText}>إرسال رمز الأمان (OTP)</Text>
                  )}
                </Pressable>
              </View>
            )}

            {/* STEP 2: VERIFY OTP & RESET PASSWORD FORM */}
            {step === "reset" && (
              <View style={styles.formSection}>
                {/* OTP Label */}
                <Text style={styles.inputLabel}>رمز التحقق المكون من 6 أرقام (OTP)</Text>

                {/* 6-Digit OTP Box (Strict LTR) */}
                <View style={styles.otpContainer}>
                  {otp.map((digit, i) => (
                    <TextInput
                      key={i}
                      ref={(ref) => {
                        otpInputRefs.current[i] = ref;
                      }}
                      value={digit}
                      onChangeText={(t) => handleOtpChange(t, i)}
                      onKeyPress={(e) => handleKeyPress(e, i)}
                      keyboardType="number-pad"
                      maxLength={1}
                      selectTextOnFocus
                      style={[
                        styles.otpBox,
                        digit ? styles.otpBoxFilled : null,
                        errorMsg ? styles.otpBoxError : null,
                      ]}
                    />
                  ))}
                </View>

                {/* New Password Field */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>كلمة المرور الجديدة</Text>
                  <View style={styles.inputWrapper}>
                    <Pressable
                      onPress={() => setShowPassword(!showPassword)}
                      style={styles.eyeBtn}
                    >
                      <MaterialCommunityIcons
                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                        size={20}
                        color={COLORS.muted}
                      />
                    </Pressable>
                    <TextInput
                      placeholder="أدخل كلمة مرور جديدة (6 خانات فأكثر)"
                      placeholderTextColor="#94A3B8"
                      value={newPassword}
                      onChangeText={(t) => {
                        setNewPassword(t);
                        setErrorMsg(null);
                      }}
                      secureTextEntry={!showPassword}
                      style={[styles.textInput, { flex: 1 }]}
                    />
                    <MaterialCommunityIcons name="lock-outline" size={20} color={COLORS.primary} />
                  </View>
                </View>

                {/* Confirm Password Field */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>تأكيد كلمة المرور الجديدة</Text>
                  <View style={styles.inputWrapper}>
                    <Pressable
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={styles.eyeBtn}
                    >
                      <MaterialCommunityIcons
                        name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                        size={20}
                        color={COLORS.muted}
                      />
                    </Pressable>
                    <TextInput
                      placeholder="أعد إدخال كلمة المرور للتأكيد"
                      placeholderTextColor="#94A3B8"
                      value={confirmPassword}
                      onChangeText={(t) => {
                        setConfirmPassword(t);
                        setErrorMsg(null);
                      }}
                      secureTextEntry={!showConfirmPassword}
                      style={[styles.textInput, { flex: 1 }]}
                    />
                    <MaterialCommunityIcons
                      name="lock-check-outline"
                      size={20}
                      color={COLORS.primary}
                    />
                  </View>
                </View>

                {/* Status Messages */}
                {errorMsg && (
                  <View style={styles.errorBanner}>
                    <MaterialCommunityIcons name="alert-circle" size={16} color={COLORS.rose} />
                    <Text style={styles.errorText}>{errorMsg}</Text>
                  </View>
                )}

                {successMsg && (
                  <View style={styles.successBanner}>
                    <MaterialCommunityIcons name="check-circle" size={16} color={COLORS.primary} />
                    <Text style={styles.successText}>{successMsg}</Text>
                  </View>
                )}

                {/* Confirm Reset Button */}
                <Pressable
                  onPress={handleResetPassword}
                  disabled={resetLoading || otp.join("").length < 6 || !newPassword}
                  style={[
                    styles.primaryBtn,
                    (resetLoading || otp.join("").length < 6 || !newPassword) && styles.btnDisabled,
                  ]}
                >
                  {resetLoading ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <Text style={styles.primaryBtnText}>حفظ وتعيين كلمة المرور</Text>
                  )}
                </Pressable>

                {/* Resend OTP Section with 60s Timer */}
                <View style={styles.resendRow}>
                  {timer > 0 ? (
                    <Text style={styles.timerText}>
                      يمكنك طلب رمز جديد بعد <Text style={styles.timerCount}>{timer}</Text> ثانية
                    </Text>
                  ) : (
                    <Pressable onPress={handleResendOtp} disabled={resending}>
                      <Text style={styles.resendLink}>
                        {resending ? "جاري الإرسال..." : "إعادة إرسال رمز التحقق"}
                      </Text>
                    </Pressable>
                  )}
                </View>

                {/* Back to Step 1 */}
                <Pressable
                  onPress={() => {
                    setStep("request");
                    setErrorMsg(null);
                  }}
                  style={styles.backStepBtn}
                >
                  <MaterialCommunityIcons name="arrow-right" size={16} color={COLORS.muted} />
                  <Text style={styles.backStepText}>تعديل البريد / رقم الهاتف</Text>
                </Pressable>
              </View>
            )}

            {/* Cancel / Close Modal */}
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>إلغاء والعودة لتسجيل الدخول</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.7)",
  },
  scrollWrapper: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#CCFBF1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.ink,
    marginBottom: 6,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 18,
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  formSection: {
    width: "100%",
  },
  inputGroup: {
    marginBottom: 14,
    width: "100%",
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.inkSoft,
    marginBottom: 6,
    textAlign: "right",
  },
  inputWrapper: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 50,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.ink,
    textAlign: "right",
    paddingHorizontal: 8,
  },
  eyeBtn: {
    padding: 6,
  },
  otpContainer: {
    flexDirection: "row",
    direction: "ltr",
    justifyContent: "center",
    gap: 8,
    marginBottom: 16,
    width: "100%",
  },
  otpBox: {
    width: 44,
    height: 52,
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.ink,
    writingDirection: "ltr",
  },
  otpBoxFilled: {
    borderColor: COLORS.primary,
    backgroundColor: "#F0FDFA",
  },
  otpBoxError: {
    borderColor: COLORS.rose,
    backgroundColor: COLORS.roseSoft,
  },
  errorBanner: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.roseSoft,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 14,
    width: "100%",
  },
  errorText: {
    color: COLORS.rose,
    fontSize: 11,
    fontWeight: "bold",
    flex: 1,
    textAlign: "right",
  },
  successBanner: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#ECFDF5",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 14,
    width: "100%",
  },
  successText: {
    color: COLORS.primaryDark,
    fontSize: 11,
    fontWeight: "bold",
    flex: 1,
    textAlign: "right",
  },
  primaryBtn: {
    width: "100%",
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 6,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  btnDisabled: {
    opacity: 0.6,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  resendRow: {
    marginTop: 14,
    alignItems: "center",
  },
  timerText: {
    fontSize: 11,
    color: COLORS.muted,
  },
  timerCount: {
    fontWeight: "bold",
    color: COLORS.primary,
  },
  resendLink: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primary,
    textDecorationLine: "underline",
  },
  backStepBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 14,
    paddingVertical: 4,
  },
  backStepText: {
    fontSize: 12,
    color: COLORS.muted,
  },
  closeBtn: {
    marginTop: 16,
    paddingVertical: 6,
  },
  closeBtnText: {
    fontSize: 12,
    color: COLORS.muted,
    textDecorationLine: "underline",
  },
});
