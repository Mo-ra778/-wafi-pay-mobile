import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { AlertModalState } from "../../types";

type Props = {
  state: AlertModalState;
  onClose: () => void;
};

export function AlertModal({ state, onClose }: Props) {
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
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* Top Status Icon */}
          <View style={[styles.iconCircle, { backgroundColor: bgSoft }]}>
            <MaterialCommunityIcons
              name={iconName as any}
              size={36}
              color={themeColor}
            />
          </View>

          {/* Title */}
          <Text style={styles.title}>{state.title}</Text>

          {/* Message */}
          <Text style={styles.message}>{state.message}</Text>

          {/* Action Button */}
          <Pressable
            onPress={handleBtnPress}
            style={[styles.btn, { backgroundColor: themeColor }]}
          >
            <Text style={styles.btnText}>
              {state.buttonText || "حسناً، فهمت"}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

export default AlertModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.65)", // Slate dark backdrop
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: 13,
    color: "#475569",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  btn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  btnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});
