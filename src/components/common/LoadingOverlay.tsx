import React from "react";
import {
  Modal,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { AnimatedWalletSvg } from "./AnimatedWalletSvg";

interface LoadingOverlayProps {
  visible: boolean;
  title?: string;
  message?: string;
}

export function LoadingOverlay({
  visible,
  title = "جاري المعالجة المصرفية بأمان...",
  message = "يرجى الانتظار، جاري التحقق وتوثيق العملية في منظومة وافي...",
}: LoadingOverlayProps) {
  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={styles.overlay}>
        {/* Floating Minimalist SVG Container (Pure Vector - Zero Background Block) */}
        <View style={styles.centerContainer}>
          {/* Real SVG Animated Wallet with Glowing Radar Waves */}
          <AnimatedWalletSvg size={110} showRipples={true} />

          {/* Minimalist Floating Typography */}
          <View style={styles.textContainer}>
            <Text style={styles.titleText}>{title}</Text>
            {message ? <Text style={styles.messageText}>{message}</Text> : null}
          </View>

          {/* Clean Fintech Badge */}
          <View style={styles.fintechBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.fintechBadgeText}>وافي | معالجة مشفرة وآمنة</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(4, 30, 27, 0.85)", // Deep emerald crystal dark backdrop
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  centerContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    alignItems: "center",
    maxWidth: 300,
    gap: 8,
    marginTop: 10,
  },
  titleText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 0.3,
  },
  messageText: {
    color: "#A7F3D0",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    opacity: 0.9,
  },
  fintechBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#34D399",
  },
  fintechBadgeText: {
    color: "#D1FAE5",
    fontSize: 11,
    fontWeight: "600",
  },
});
