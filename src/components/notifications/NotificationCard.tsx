import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Haptics from "expo-haptics";
import * as Clipboard from "expo-clipboard";
import { InAppNotification } from "../../services/walletService";
import { COLORS } from "../../constants/theme";

interface NotificationCardProps {
  item: InAppNotification;
  onPress: () => void;
}

export function NotificationCard({ item, onPress }: NotificationCardProps) {
  const isOtp = item.type === "otp" || item.title.includes("OTP") || item.title.includes("التحقق");
  const isRemittance = item.title.includes("حوالة") || item.message.includes("حوالة");

  // Extract 6-digit OTP from message if present
  const otpMatch = item.message.match(/\[\s*(\d{6})\s*\]/) || item.message.match(/\b\d{6}\b/);
  const otpCode = otpMatch ? (otpMatch[1] || otpMatch[0]) : null;

  // Extract Remittance Code if present (e.g. REM-123456 or codes)
  const remMatch = item.message.match(/REM-[A-Z0-9]+/i) || item.message.match(/(?:رقم الحوالة|كود الحوالة)[:\s]+([A-Z0-9-]+)/i);
  const remCode = remMatch ? remMatch[0].replace(/(?:رقم الحوالة|كود الحوالة)[:\s]+/i, "") : null;

  const copyText = async (text: string) => {
    await Clipboard.setStringAsync(text);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.notifCard,
        isOtp && styles.notifCardOtp,
        isRemittance && styles.notifCardRemittance,
        !item.is_read && styles.notifUnread,
      ]}
    >
      <View
        style={[
          styles.notifIcon,
          isOtp
            ? { backgroundColor: COLORS.amberSoft }
            : isRemittance
              ? { backgroundColor: COLORS.blueSoft }
              : { backgroundColor: COLORS.primaryLight },
        ]}
      >
        <MaterialCommunityIcons
          name={
            isOtp
              ? "shield-key-outline"
              : isRemittance
                ? "cash-multiple"
                : "bell-ring-outline"
          }
          size={20}
          color={isOtp ? COLORS.amber : isRemittance ? COLORS.blue : COLORS.primary}
        />
      </View>
      <View style={{ flex: 1, marginHorizontal: 12 }}>
        <Text
          style={[
            styles.notifTitle,
            isOtp && { color: COLORS.amber, fontWeight: "bold" },
            isRemittance && { color: COLORS.blue, fontWeight: "bold" },
          ]}
        >
          {item.title}
        </Text>
        <Text style={styles.notifBody}>{item.message}</Text>

        {/* OTP Highlight Box with One-Tap Copy */}
        {isOtp && otpCode && (
          <View style={styles.otpActionRow}>
            <View style={styles.otpCodeBadge}>
              <Text style={styles.otpCodeText}>{otpCode}</Text>
            </View>
            <Pressable onPress={() => copyText(otpCode)} style={styles.copyOtpBtn}>
              <MaterialCommunityIcons name="content-copy" size={14} color="#FFFFFF" />
              <Text style={styles.copyOtpBtnText}>نسخ الرمز</Text>
            </Pressable>
          </View>
        )}

        {/* Remittance Code Quick Copy */}
        {isRemittance && remCode && (
          <View style={styles.otpActionRow}>
            <View style={[styles.otpCodeBadge, { backgroundColor: COLORS.blueSoft, borderColor: "#BFDBFE" }]}>
              <Text style={[styles.otpCodeText, { color: COLORS.blue, fontSize: 13 }]}>{remCode}</Text>
            </View>
            <Pressable onPress={() => copyText(remCode)} style={[styles.copyOtpBtn, { backgroundColor: COLORS.blue }]}>
              <MaterialCommunityIcons name="content-copy" size={14} color="#FFFFFF" />
              <Text style={styles.copyOtpBtnText}>نسخ رقم الحوالة</Text>
            </Pressable>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  notifCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  notifCardOtp: {
    borderColor: COLORS.amber,
    backgroundColor: "#FFFDF5",
  },
  notifCardRemittance: {
    borderColor: "#BFDBFE",
    backgroundColor: "#F8FAFC",
  },
  notifUnread: {
    borderRightWidth: 4,
    borderRightColor: COLORS.primary,
  },
  notifIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  notifTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "right",
  },
  notifBody: {
    fontSize: 11,
    color: COLORS.inkSoft,
    textAlign: "right",
    marginTop: 2,
    lineHeight: 18,
  },
  otpActionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 8,
  },
  otpCodeBadge: {
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#FDE68A",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
    direction: "ltr",
  },
  otpCodeText: {
    fontSize: 16,
    fontWeight: "900",
    color: "#92400E",
    letterSpacing: 2,
    writingDirection: "ltr",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  copyOtpBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.amber,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  copyOtpBtnText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
});
