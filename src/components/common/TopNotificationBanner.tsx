import React, { useEffect, useRef } from "react";
import {
  Animated,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { InAppNotification } from "../../services/walletService";
import { COLORS } from "../../constants/theme";

interface TopNotificationBannerProps {
  notification: InAppNotification | null;
  topInset: number;
  onPress: (notif: InAppNotification) => void;
  onDismiss: () => void;
}

export function TopNotificationBanner({
  notification,
  topInset,
  onPress,
  onDismiss,
}: TopNotificationBannerProps) {
  const translateY = useRef(new Animated.Value(-150)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (notification) {
      // Clear previous auto-dismiss timer
      if (timerRef.current) clearTimeout(timerRef.current);

      // Slide in from top
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          bounciness: 6,
          speed: 12,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto dismiss after 5 seconds
      timerRef.current = setTimeout(() => {
        dismissBanner();
      }, 5000);
    } else {
      dismissBanner();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [notification]);

  const dismissBanner = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -150,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onDismiss();
    });
  };

  if (!notification) return null;

  const isOtp =
    notification.type === "otp" ||
    notification.title.includes("OTP") ||
    notification.title.includes("التحقق");
  const isRemittance =
    notification.title.includes("حوالة") || notification.message.includes("حوالة");

  const iconName = isOtp
    ? "shield-key-outline"
    : isRemittance
      ? "cash-multiple"
      : "bell-ring-outline";

  const themeColor = isOtp
    ? COLORS.amber
    : isRemittance
      ? COLORS.blue
      : COLORS.primary;

  const themeBg = isOtp
    ? COLORS.amberSoft
    : isRemittance
      ? COLORS.blueSoft
      : COLORS.primaryLight;

  return (
    <Animated.View
      style={[
        styles.bannerContainer,
        {
          top: Math.max(topInset, 12),
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <Pressable
        onPress={() => {
          onPress(notification);
          dismissBanner();
        }}
        style={[styles.bannerCard, { borderLeftColor: themeColor }]}
      >
        <View style={[styles.iconBox, { backgroundColor: themeBg }]}>
          <MaterialCommunityIcons name={iconName as any} size={22} color={themeColor} />
        </View>

        <View style={styles.textContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.appName}>وَافِـي · إشعار مصرفي وارد</Text>
            <Text style={styles.timeText}>الآن</Text>
          </View>
          <Text style={[styles.title, { color: themeColor }]} numberOfLines={1}>
            {notification.title}
          </Text>
          <Text style={styles.message} numberOfLines={2}>
            {notification.message}
          </Text>
        </View>

        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            dismissBanner();
          }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={styles.closeBtn}
        >
          <MaterialCommunityIcons name="close" size={18} color={COLORS.muted} />
        </Pressable>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    position: "absolute",
    left: 14,
    right: 14,
    zIndex: 9999,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
  },
  bannerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 5,
    gap: 10,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  appName: {
    fontSize: 10,
    fontWeight: "bold",
    color: COLORS.muted,
    textTransform: "uppercase",
  },
  timeText: {
    fontSize: 10,
    color: COLORS.faint,
  },
  title: {
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "right",
  },
  message: {
    fontSize: 11,
    color: COLORS.inkSoft,
    textAlign: "right",
    marginTop: 2,
    lineHeight: 16,
  },
  closeBtn: {
    padding: 4,
  },
});
