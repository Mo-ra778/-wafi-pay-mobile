import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { UserProfile } from "../../data";
import { COLORS } from "../../constants/theme";

interface TopProfileBarProps {
  user: UserProfile;
  unreadCount: number;
  onProfilePress: () => void;
  onNotificationsPress: () => void;
}

export function TopProfileBar({
  user,
  unreadCount,
  onProfilePress,
  onNotificationsPress,
}: TopProfileBarProps) {
  return (
    <View style={styles.topProfileBar}>
      <View style={styles.topUserRow}>
        <Pressable onPress={onProfilePress} style={styles.avatarPill}>
          <Text style={styles.avatarPillText}>{user.full_name.charAt(0)}</Text>
        </Pressable>
        <View style={{ flex: 1, marginHorizontal: 10 }}>
          <Text style={styles.overline}>محفظة رقمية معتمدة</Text>
          <Text style={styles.greeting} numberOfLines={1}>
            {user.full_name}
          </Text>
        </View>
      </View>

      <Pressable onPress={onNotificationsPress} style={styles.bell}>
        <MaterialCommunityIcons name="bell-outline" size={22} color={COLORS.ink} />
        {unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unreadCount}</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  topProfileBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  topUserRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatarPill: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  avatarPillText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  overline: {
    fontSize: 11,
    fontWeight: "bold",
    color: COLORS.muted,
    textTransform: "uppercase",
  },
  greeting: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.ink,
    marginTop: 1,
  },
  bell: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: COLORS.rose,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },
});
