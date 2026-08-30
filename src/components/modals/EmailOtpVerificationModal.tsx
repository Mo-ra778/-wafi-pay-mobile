import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Haptics from "expo-haptics";
import { AuthService } from "../../services/authService";
import { SoundService } from "../../services/soundService";
import { UserProfile } from "../../data";
import { COLORS } from "../../constants/theme";

type Props = {
  visible: boolean;
  email: string;
  phone?: string;
  onClose: () => void;
  onVerified: (user?: UserProfile) => void;
};

export function EmailOtpVerificationModal({ visible, email, phone, onClose, onVerified }: Props) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [timer, setTimer] = useState(60);

  const inputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (!visible) return;

    setOtp(["", "", "", "", "", ""]);
    setErrorMsg(null);
    setSuccessMsg(null);
    setTimer(60);

    // Auto-focus first input after modal opens
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 300);

    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [visible]);

  const handleOtpChange = (text: string, index: number) => {
    setErrorMsg(null);
    const cleanText = text.replace(/[^0-9]/g, "");

    // Handling paste of full 6-digit code
    if (cleanText.length >= 6) {
      const digits = cleanText.slice(0, 6).split("");
      setOtp(digits);
      inputRefs.current[5]?.focus();
      handleVerifyCode(digits.join(""));
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = cleanText.slice(-1);
    setOtp(newOtp);

    // Move to next input
    if (cleanText && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all 6 digits filled
    if (index === 5 && cleanText) {
      const fullCode = newOtp.join("");
      if (fullCode.length === 6) {
        handleVerifyCode(fullCode);
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyCode = async (codeToVerify?: string) => {
    const code = codeToVerify || otp.join("");
    if (code.length < 6) {
      setErrorMsg("يرجى إدخال الرمز كاملاً (6 أرقام)");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg(null);

      const cleanEmail = (email || "").trim();
      const res = await AuthService.verifyEmailOtp(cleanEmail, code, phone);

      if (res.success || res.user) {
        SoundService.playSuccess();
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        setSuccessMsg("تم التحقق من بريدك الإلكتروني وتفعيل الحساب بنجاح! 🟢");
        setTimeout(() => {
          onVerified(res.user);
        }, 1200);
      } else {
        throw new Error(res.message || "رمز التحقق غير صحيح أو انتهت صلاحيته");
      }
    } catch (err: any) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      setErrorMsg(err.message || "رمز التحقق غير صحيح أو منتهي الصلاحية");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0 || resending) return;

    try {
      setResending(true);
      setErrorMsg(null);
      const cleanEmail = (email || "").trim();
      await AuthService.resendEmailOtp(cleanEmail, phone);
      setTimer(60);
      setSuccessMsg("تم إرسال رمز تحقق جديد إلى بريدك ✉️");
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (err: any) {
      setErrorMsg(err.message || "تعذر إعادة إرسال الرمز، حاول لاحقاً");
    } finally {
      setResending(false);
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* Header Icon */}
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="email-check-outline" size={38} color="#0D9488" />
          </View>

          {/* Title & Description */}
          <Text style={styles.title}>تأكيد البريد الإلكتروني</Text>
          <Text style={styles.subtitle}>
            تم إرسال رمز تحقق مصرفي مكون من 6 أرقام إلى بريدك الإلكتروني:
          </Text>
          <View style={styles.emailPill}>
            <Text style={styles.emailText}>{email}</Text>
          </View>

          {/* 6-Digit OTP Inputs */}
          <View style={styles.otpContainer}>
            {otp.map((digit, i) => (
              <TextInput
                key={i}
                ref={(ref) => {
                  inputRefs.current[i] = ref;
                }}
                value={digit}
                onChangeText={(text) => handleOtpChange(text, i)}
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

          {/* Submit Button */}
          <Pressable
            onPress={() => handleVerifyCode()}
            disabled={loading || otp.join("").length < 6}
            style={[
              styles.verifyBtn,
              (loading || otp.join("").length < 6) && styles.btnDisabled,
            ]}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.verifyBtnText}>تأكيد وتفعيل الحساب</Text>
            )}
          </Pressable>

          {/* Resend OTP Section */}
          <View style={styles.resendRow}>
            {timer > 0 ? (
              <Text style={styles.timerText}>
                يمكنك طلب رمز جديد بعد <Text style={styles.timerCount}>{timer}</Text> ثانية
              </Text>
            ) : (
              <Pressable onPress={handleResend} disabled={resending}>
                <Text style={styles.resendLink}>
                  {resending ? "جاري الإرسال..." : "إعادة إرسال رمز التحقق"}
                </Text>
              </Pressable>
            )}
          </View>

          {/* Close / Later */}
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>التحقق لاحقاً</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 380,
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
  },
  emailPill: {
    backgroundColor: "#F1F5F9",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginTop: 8,
    marginBottom: 20,
  },
  emailText: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primaryDark,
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
  },
  verifyBtn: {
    width: "100%",
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  btnDisabled: {
    opacity: 0.6,
  },
  verifyBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  resendRow: {
    marginTop: 16,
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
  closeBtn: {
    marginTop: 14,
    paddingVertical: 6,
  },
  closeBtnText: {
    fontSize: 11,
    color: COLORS.muted,
  },
});
