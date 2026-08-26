import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Operation } from "../../types";
import { COLORS } from "../../constants/theme";

interface QuickActionsBarProps {
  onStartOperation: (operation: Operation) => void;
}

export function QuickActionsBar({ onStartOperation }: QuickActionsBarProps) {
  return (
    <View style={styles.quickActionsBar}>
      <CircleActionItem
        icon="bank-transfer"
        label="تحويل"
        sub="لمشترك"
        color={COLORS.primary}
        bg={COLORS.primaryLight}
        onPress={() => onStartOperation("transfer")}
      />
      <CircleActionItem
        icon="cash-multiple"
        label="حوالة كاش"
        sub="غير مسجل"
        color={COLORS.amber}
        bg={COLORS.amberSoft}
        onPress={() => onStartOperation("remittance")}
      />
      <CircleActionItem
        icon="swap-horizontal-bold"
        label="مصارفة"
        sub="تبديل عملة"
        color={COLORS.blue}
        bg={COLORS.blueSoft}
        onPress={() => onStartOperation("exchange")}
      />
      <CircleActionItem
        icon="cash-fast"
        label="سحب نقدي"
        sub="عبر الوكيل"
        color="#78350F"
        bg="#FEF3C7"
        onPress={() => onStartOperation("withdraw")}
      />
    </View>
  );
}

function CircleActionItem({
  icon,
  label,
  sub,
  color,
  bg,
  onPress,
}: {
  icon: any;
  label: string;
  sub: string;
  color: string;
  bg: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.circleActionBox}>
      <View style={[styles.circleIcon, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.circleActionLabel}>{label}</Text>
      <Text style={styles.circleActionSub}>{sub}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  quickActionsBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginBottom: 20,
  },
  circleActionBox: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  circleIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  circleActionLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "center",
  },
  circleActionSub: {
    fontSize: 9,
    color: COLORS.muted,
    textAlign: "center",
  },
});
