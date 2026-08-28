import React, { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Haptics from "expo-haptics";
import * as Clipboard from "expo-clipboard";
import { COLORS } from "../../constants/theme";
import { InAppNotification } from "../../services/walletService";

interface OtpWithdrawalModalProps {
  visible: boolean;
  notification: InAppNotification | null;
  onClose: () => void;
}

export function OtpWithdrawalModal({
  visible,
  notification,
  onClose,
}: OtpWithdrawalModalProps) {
  // 5 minutes OTP countdown (300 seconds)
  const [timeLeft, setTimeLeft] = useState(300);
  const [copied, setCopied] = useState(false);

  // Extract 6-digit OTP code
  const otpCode = notification?.message.match(/\b\d{6}\b/)?.[0] || "123456";

  // Calculate elapsed time from notification created_at if valid
  useEffect(() => {
    if (!visible) return;

    let initialSeconds = 300;
    if (notification?.created_at) {
      const createdTime = new Date(notification.created_at).getTime();
      const now = Date.now();
      const elapsed = Math.floor((now - createdTime) / 1000);
      if (elapsed > 0 && elapsed < 300) {
        initialSeconds = 300 - elapsed;
      } else if (elapsed >= 300) {
        initialSeconds = 0;
      }
    }
    setTimeLeft(initialSeconds);
    setCopied(false);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [visible, notification]);

  const copyCode = async () => {
    await Clipboard.setStringAsync(otpCode);
    setCopied(true);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  const isExpired = timeLeft === 0;

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="shield-key" size={32} color="#D97706" />
            </View>
            <Text style={styles.title}>رمز التحقق للسحب النقدي (OTP)</Text>
            <Text style={styles.subtitle}>
              طلب الوكيل عملية سحب نقدي من محفظتك. زوّد الوكيل بهذا الرمز لتأكيد العملية.
            </Text>
          </View>

          {/* OTP Box */}
          <View style={[styles.otpBox, isExpired && styles.otpBoxExpired]}>
            <Text style={[styles.otpDigits, isExpired && styles.otpDigitsExpired]}>
              {otpCode.split("").join(" ")}
            </Text>

            <Pressable
              onPress={copyCode}
              disabled={isExpired}
              style={[styles.copyBtn, copied && styles.copyBtnSuccess]}
            >
              <MaterialCommunityIcons
                name={copied ? "check" : "content-copy"}
                size={16}
                color="#FFFFFF"
              />
              <Text style={styles.copyBtnText}>{copied ? "تم النسخ!" : "نسخ الرمز"}</Text>
            </Pressable>
          </View>

          {/* Timer Countdown */}
          <View style={styles.timerRow}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={18}
              color={isExpired ? "#EF4444" : "#D97706"}
            />
            <Text style={[styles.timerText, isExpired && { color: "#EF4444" }]}>
              {isExpired
                ? "انتهت صلاحية هذا الرمز (5 دقائق)"
                : `صلاحية الرمز تنتهي خلال: ${formattedTime}`}
            </Text>
          </View>

          {/* Security Notice */}
          <View style={styles.warningBox}>
            <MaterialCommunityIcons name="alert-circle-outline" size={20} color="#B45309" />
            <Text style={styles.warningText}>
              ⚠️ تنبيه أمني: لا تشارك هذا الرمز مع أي شخص إلا بعد استلامك للمبلغ المالي نقداً من الوكيل المعتمد مباشرة.
            </Text>
          </View>

          <Pressable onPress={onClose} style={styles.closeActionBtn}>
            <Text style={styles.closeActionBtnText}>إغلاق النافذة</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.65)",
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
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12,
  },
  header: {
    alignItems: "center",
    marginBottom: 16,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: "#FEF3C7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 18,
    paddingHorizontal: 8,
  },
  otpBox: {
    width: "100%",
    backgroundColor: "#FFFBEB",
    borderWidth: 2,
    borderColor: "#FCD34D",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  otpBoxExpired: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FCA5A5",
  },
  otpDigits: {
    fontSize: 32,
    fontWeight: "900",
    color: "#B45309",
    letterSpacing: 4,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  otpDigitsExpired: {
    color: "#9CA3AF",
    textDecorationLine: "line-through",
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#D97706",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  copyBtnSuccess: {
    backgroundColor: "#059669",
  },
  copyBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
  },
  timerText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#D97706",
  },
  warningBox: {
    flexDirection: "row",
    backgroundColor: "#FEF3C7",
    padding: 12,
    borderRadius: 12,
    gap: 8,
    marginBottom: 20,
  },
  warningText: {
    flex: 1,
    fontSize: 11,
    color: "#92400E",
    lineHeight: 17,
    textAlign: "right",
  },
  closeActionBtn: {
    width: "100%",
    backgroundColor: "#F1F5F9",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  closeActionBtnText: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: "bold",
  },
});
