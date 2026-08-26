import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { COLORS } from "../../constants/theme";

interface FilterPillProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

export function FilterPill({ label, active, onPress }: FilterPillProps) {
  return (
    <Pressable onPress={onPress} style={[styles.filterPill, active && styles.filterPillActive]}>
      <Text style={[styles.filterPillText, active && styles.filterPillTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  filterPill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#E2E8F0",
  },
  filterPillActive: {
    backgroundColor: COLORS.ink,
  },
  filterPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.muted,
  },
  filterPillTextActive: {
    color: "#FFFFFF",
  },
});
