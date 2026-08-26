import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

export type AlertType = "error" | "success" | "warning" | "info";

export type AlertModalState = {
  visible: boolean;
  type: AlertType;
  title: string;
  message: string;
  buttonText?: string;
  onConfirm?: () => void;
};

type Props = {
  state: AlertModalState;
  onClose: () => void;
};

export default function AlertModal({ state, onClose }: Props) {
  if (!state.visible) return null;

  const isError = state.type === "error";
  const isSuccess = state.type === "success";
  const isWarning = state.type === "warning";

  const iconName = isError
    ? "alert-circle"
    : isSuccess
      ? "check-circle"
      : isWarning
        ? "alert"
        : "information";

  const themeColor = isError
    ? "#E11D48" // Rose Red
    : isSuccess
      ? "#10B981" // Emerald Green
      : isWarning
        ? "#F59E0B" // Amber
        : "#0D9488"; // Teal

  const bgSoft = isError
    ? "#FFE4E6"
    : isSuccess
      ? "#ECFDF5"
      : isWarning
        ? "#FEF3C7"
        : "#CCFBF1";

  const handleBtnPress = () => {
    if (state.onConfirm) {
      state.onConfirm();
    }
    onClose();
  };

  return (
    <Modal
      visible={state.visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.card}>
          <View style={styles.handle} />
          <View style={[styles.iconCircle, { backgroundColor: bgSoft }]}>
            <MaterialCommunityIcons
              name={iconName}
              size={32}
              color={themeColor}
            />
          </View>
          <Text style={styles.eyebrow}>
            {isSuccess
              ? "اكتملت العملية"
              : isError
                ? "تحتاج إلى مراجعة"
                : isWarning
                  ? "تنبيه مهم"
                  : "معلومة"}
          </Text>
          <Text style={styles.title}>{state.title}</Text>
          <Text style={styles.message}>{state.message}</Text>
          <Pressable
            onPress={handleBtnPress}
            style={({ pressed }) => [
              styles.actionBtn,
              { backgroundColor: themeColor },
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.actionBtnText}>
              {state.buttonText || "حسناً، تم"}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(20, 41, 35, 0.48)",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingBottom: 16,
    zIndex: 9999,
  },
  card: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: "#FFFEFA",
    borderRadius: 28,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 10,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 99,
    backgroundColor: "#D8D1C5",
    marginBottom: 16,
  },
  eyebrow: {
    color: "#6C756E",
    fontSize: 11,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 5,
  },
  title: {
    fontSize: 19,
    fontWeight: "800",
    color: "#183C35",
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: 13,
    color: "#58645F",
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 18,
  },
  actionBtn: {
    width: "100%",
    minHeight: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  actionBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
});