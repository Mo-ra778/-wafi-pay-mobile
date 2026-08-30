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

type ForgotStep = "request" | "verify_otp" | "new_password";

export function ForgotPasswordModal({
  visible,
  initialIdentifier = "",
  onClose,
  onSuccess,
}: ForgotPasswordModalProps) {
  // 3 Distinct Steps:
  // 1. "request"      -> Enter email/phone to receive OTP
  // 2. "verify_otp"   -> Verify 6-digit OTP code first
  // 3. "new_password" -> Set & confirm new password
  const [step, setStep] = useState<ForgotStep>("request");

  // Step 1 States
  const [identifier, setIdentifier] = useState("");
  const [requestLoading, setRequestLoading] = useState(false);
  const [targetEmail, setTargetEmail] = useState("");

  // Step 2 States (OTP Verification)
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [verifiedOtp, setVerifiedOtp] = useState("");
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(60);

  // Step 3 States (New Password)
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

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
    setVerifiedOtp("");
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
    if (!visible || step !== "verify_otp") return;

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

  // STEP 1: Request Password Reset OTP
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
        setStep("verify_otp");
        setSuccessMsg(null);
        setTimeout(() => {
          otpInputRefs.current[0]?.focus();
        }, 300);
      }, 800);
    } catch (err: any) {
      haptic("error");
      setErrorMsg(
        err.message || "تعذر إرسال رمز التحقق، يرجى التأكد من البيانات والمحاولة مجدداً."
      );
    } finally {
      setRequestLoading(false);
    }
  };

  // STEP 2: OTP Input Handling
  const handleOtpChange = (text: string, index: number) => {
    setErrorMsg(null);
    const cleanText = text.replace(/[^0-9]/g, "");

    // Paste handling of full 6-digit code
    if (cleanText.length >= 6) {
      const digits = cleanText.slice(0, 6).split("");
      setOtp(digits);
      otpInputRefs.current[5]?.focus();
      handleVerifyOtp(digits.join(""));
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = cleanText.slice(-1);
    setOtp(newOtp);

    if (cleanText && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when 6th digit entered
    if (index === 5 && cleanText) {
      const fullCode = newOtp.join("");
      if (fullCode.length === 6) {
        handleVerifyOtp(fullCode);
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // STEP 2: Verify OTP Code Only
  const handleVerifyOtp = async (codeToVerify?: string) => {
    const fullOtp = (codeToVerify || otp.join("")).trim();
    if (fullOtp.length < 6) {
      haptic("error");
      setErrorMsg("يرجى إدخال رمز التحقق المكون من 6 أرقام كاملاً.");
      return;
    }

    try {
      setVerifyLoading(true);
      setErrorMsg(null);

      const targetId = targetEmail || identifier.trim();
      const res = await AuthService.verifyResetOtp(targetId, fullOtp);

      haptic("success");
      SoundService.playSuccess();
      setVerifiedOtp(fullOtp);
      setSuccessMsg(res.message || "تم التحقق من الرمز بنجاح! يمكنك الآن تعيين كلمة المرور.");

      setTimeout(() => {
        setStep("new_password");
        setSuccessMsg(null);
      }, 700);
    } catch (err: any) {
      haptic("error");
      setErrorMsg(
        err.message || "رمز التحقق غير صحيح أو انتهت صلاحيته، يرجى التأكد وإعادة المحاولة."
      );
    } finally {
      setVerifyLoading(false);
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
      setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 200);
    } catch (err: any) {
      haptic("error");
      setErrorMsg(err.message || "تعذر إعادة إرسال الرمز، حاول لاحقاً.");
    } finally {
      setResending(false);
    }
  };

  // STEP 3: Confirm & Save New Password
  const handleResetPassword = async () => {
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

    const codeToUse = verifiedOtp || otp.join("").trim();
    if (codeToUse.length < 6) {
      haptic("error");
      setStep("verify_otp");
      setErrorMsg("انتهت صلاحية الجلسة، يرجى إعادة إدخال رمز التحقق.");
      return;
    }

    try {
      setResetLoading(true);
      setErrorMsg(null);

      const res = await AuthService.resetPassword({
        identifier: targetEmail || identifier.trim(),
        otp: codeToUse,
        password: newPassword,
      });

      haptic("success");
      SoundService.playSuccess();
      setSuccessMsg(res.message || "تم إعادة تعيين كلمة المرور بنجاح!");

      setTimeout(() => {
        onSuccess(
          "تم إعادة تعيين كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة."
        );
      }, 1000);
    } catch (err: any) {
      haptic("error");
      setErrorMsg(err.message || "فشل تعيين كلمة المرور، يرجى المحاولة مجدداً.");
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
            <View
              style={[
                styles.iconCircle,
                step === "verify_otp"
                  ? styles.iconCircleOtp
                  : step === "new_password"
                  ? styles.iconCirclePass
                  : null,
              ]}
            >
              <MaterialCommunityIcons
                name={
                  step === "request"
                    ? "lock-reset"
                    : step === "verify_otp"
                    ? "shield-check"
                    : "key-variant"
                }
                size={36}
                color={
                  step === "request"
                    ? COLORS.primary
                    : step === "verify_otp"
                    ? "#0284C7"
                    : "#059669"
                }
              />
            </View>

            {/* Stepper Progress Indicator */}
            <View style={styles.stepperContainer}>
              {/* Step 1 indicator */}
              <View style={styles.stepItem}>
                <View
                  style={[
                    styles.stepCircle,
                    step === "request"
                      ? styles.stepCircleActive
                      : styles.stepCircleDone,
                  ]}
                >
                  {step !== "request" ? (
                    <MaterialCommunityIcons name="check" size={14} color="#FFFFFF" />
                  ) : (
                    <Text style={styles.stepCircleTextActive}>1</Text>
                  )}
                </View>
                <Text
                  style={[
                    styles.stepLabel,
                    step === "request" && styles.stepLabelActive,
                  ]}
                >
                  طلب الرمز
                </Text>
              </View>

              <View
                style={[
                  styles.stepLine,
                  step !== "request" && styles.stepLineActive,
                ]}
              />

              {/* Step 2 indicator */}
              <View style={styles.stepItem}>
                <View
                  style={[
                    styles.stepCircle,
                    step === "verify_otp"
                      ? styles.stepCircleActive
                      : step === "new_password"
                      ? styles.stepCircleDone
                      : styles.stepCircleInactive,
                  ]}
                >
                  {step === "new_password" ? (
                    <MaterialCommunityIcons name="check" size={14} color="#FFFFFF" />
                  ) : (
                    <Text
                      style={
                        step === "verify_otp"
                          ? styles.stepCircleTextActive
                          : styles.stepCircleTextInactive
                      }
                    >
                      2
                    </Text>
                  )}
                </View>
                <Text
                  style={[
                    styles.stepLabel,
                    step === "verify_otp" && styles.stepLabelActive,
                  ]}
                >
                  تحقق الرمز
                </Text>
              </View>

              <View
                style={[
                  styles.stepLine,
                  step === "new_password" && styles.stepLineActive,
                ]}
              />

              {/* Step 3 indicator */}
              <View style={styles.stepItem}>
                <View
                  style={[
                    styles.stepCircle,
                    step === "new_password"
                      ? styles.stepCircleActive
                      : styles.stepCircleInactive,
                  ]}
                >
                  <Text
                    style={
                      step === "new_password"
                        ? styles.stepCircleTextActive
                        : styles.stepCircleTextInactive
                    }
                  >
                    3
                  </Text>
                </View>
                <Text
                  style={[
                    styles.stepLabel,
                    step === "new_password" && styles.stepLabelActive,
                  ]}
                >
                  كلمة المرور
                </Text>
              </View>
            </View>

            {/* Title & Subtitle */}
            <Text style={styles.title}>
              {step === "request"
                ? "استعادة كلمة المرور"
                : step === "verify_otp"
                ? "تأكيد رمز الأمان (OTP)"
                : "تعيين كلمة المرور الجديدة"}
            </Text>
            <Text style={styles.subtitle}>
              {step === "request"
                ? "أدخل بريدك الإلكتروني أو رقم هاتفك المسجل وسنرسل لك رمز تحقق آمن لمساعدتك في استعادة حسابك."
                : step === "verify_otp"
                ? `تم إرسال رمز تحقق مالي (OTP) مكون من 6 أرقام إلى بريدك الإلكتروني (${targetEmail || identifier}). يرجى كتابته للتحقق.`
                : "تم التحقق من هويتك بنجاح! يرجى إدخال كلمة مرور قوية وجديدة لحسابك."}
            </Text>

            {/* Status Messages */}
            {errorMsg && (
              <View style={styles.errorBanner}>
                <MaterialCommunityIcons name="alert-circle" size={18} color={COLORS.rose} />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            )}

            {successMsg && (
              <View style={styles.successBanner}>
                <MaterialCommunityIcons name="check-circle" size={18} color="#059669" />
                <Text style={styles.successText}>{successMsg}</Text>
              </View>
            )}

            {/* ================================================= */}
            {/* STEP 1: REQUEST OTP FORM                          */}
            {/* ================================================= */}
            {step === "request" && (
              <View style={styles.formSection}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>البريد الإلكتروني أو رقم الهاتف</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      placeholder="مثال: name@example.com أو 770000000"
                      placeholderTextColor="#94A3B8"
                      value={identifier}
                      onChangeText={(t) => {
                        setIdentifier(t);
                        setErrorMsg(null);
                      }}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      style={styles.textInput}
                    />
                    <MaterialCommunityIcons
                      name="account-outline"
                      size={20}
                      color={COLORS.primary}
                    />
                  </View>
                </View>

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
                    <View style={styles.btnRow}>
                      <MaterialCommunityIcons name="send" size={18} color="#FFFFFF" />
                      <Text style={styles.primaryBtnText}>إرسال رمز الأمان (OTP)</Text>
                    </View>
                  )}
                </Pressable>
              </View>
            )}

            {/* ================================================= */}
            {/* STEP 2: VERIFY OTP ONLY                           */}
            {/* ================================================= */}
            {step === "verify_otp" && (
              <View style={styles.formSection}>
                <Text style={styles.inputLabel}>رمز التحقق المكون من 6 أرقام</Text>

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

                {/* Verify OTP Button */}
                <Pressable
                  onPress={() => handleVerifyOtp()}
                  disabled={verifyLoading || otp.join("").length < 6}
                  style={[
                    styles.primaryBtn,
                    { backgroundColor: "#0284C7" },
                    (verifyLoading || otp.join("").length < 6) && styles.btnDisabled,
                  ]}
                >
                  {verifyLoading ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <View style={styles.btnRow}>
                      <MaterialCommunityIcons name="shield-check" size={18} color="#FFFFFF" />
                      <Text style={styles.primaryBtnText}>التحقق من الرمز ومتابعة</Text>
                    </View>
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
                        {resending ? "جاري الإرسال..." : "إعادة إرسال رمز التحقق ✉️"}
                      </Text>
                    </Pressable>
                  )}
                </View>

                {/* Back to Step 1 */}
                <Pressable
                  onPress={() => {
                    setStep("request");
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  style={styles.backStepBtn}
                >
                  <MaterialCommunityIcons name="arrow-right" size={16} color={COLORS.muted} />
                  <Text style={styles.backStepText}>تعديل البريد / رقم الهاتف</Text>
                </Pressable>
              </View>
            )}

            {/* ================================================= */}
            {/* STEP 3: SET NEW PASSWORD                          */}
            {/* ================================================= */}
            {step === "new_password" && (
              <View style={styles.formSection}>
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
                    <MaterialCommunityIcons name="lock-outline" size={20} color="#059669" />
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
                      color="#059669"
                    />
                  </View>
                </View>

                {/* Confirm Reset Button */}
                <Pressable
                  onPress={handleResetPassword}
                  disabled={resetLoading || !newPassword || !confirmPassword}
                  style={[
                    styles.primaryBtn,
                    { backgroundColor: "#059669" },
                    (resetLoading || !newPassword || !confirmPassword) && styles.btnDisabled,
                  ]}
                >
                  {resetLoading ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <View style={styles.btnRow}>
                      <MaterialCommunityIcons name="check-bold" size={18} color="#FFFFFF" />
                      <Text style={styles.primaryBtnText}>حفظ وتعيين كلمة المرور</Text>
                    </View>
                  )}
                </Pressable>

                {/* Back to Step 2 if needed */}
                <Pressable
                  onPress={() => {
                    setStep("verify_otp");
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  style={styles.backStepBtn}
                >
                  <MaterialCommunityIcons name="arrow-right" size={16} color={COLORS.muted} />
                  <Text style={styles.backStepText}>العودة للرمز</Text>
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
    backgroundColor: "rgba(15, 23, 42, 0.75)",
  },
  scrollWrapper: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420,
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
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#CCFBF1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  iconCircleOtp: {
    backgroundColor: "#E0F2FE",
  },
  iconCirclePass: {
    backgroundColor: "#D1FAE5",
  },
  stepperContainer: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  stepItem: {
    alignItems: "center",
    gap: 4,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  stepCircleActive: {
    backgroundColor: COLORS.primary,
  },
  stepCircleDone: {
    backgroundColor: "#059669",
  },
  stepCircleInactive: {
    backgroundColor: "#E2E8F0",
  },
  stepCircleTextActive: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  stepCircleTextInactive: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "bold",
  },
  stepLabel: {
    fontSize: 10,
    color: "#94A3B8",
    fontWeight: "500",
  },
  stepLabelActive: {
    color: COLORS.ink,
    fontWeight: "bold",
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: "#E2E8F0",
    marginHorizontal: 6,
    marginBottom: 16,
  },
  stepLineActive: {
    backgroundColor: "#059669",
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
    borderColor: "#0284C7",
    backgroundColor: "#F0F9FF",
  },
  otpBoxError: {
    borderColor: COLORS.rose,
    backgroundColor: COLORS.roseSoft,
  },
  errorBanner: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.roseSoft,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 14,
    width: "100%",
  },
  errorText: {
    color: COLORS.rose,
    fontSize: 12,
    fontWeight: "bold",
    flex: 1,
    textAlign: "right",
  },
  successBanner: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#ECFDF5",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 14,
    width: "100%",
  },
  successText: {
    color: "#065F46",
    fontSize: 12,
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  btnRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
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
    color: "#0284C7",
  },
  resendLink: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#0284C7",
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
