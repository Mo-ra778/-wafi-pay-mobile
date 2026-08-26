import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tab } from "../../types";
import { COLORS } from "../../constants/theme";

interface BottomNavBarProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
  unreadNotifications: number;
  bottomInset: number;
}

export function BottomNavBar({
  currentTab,
  onTabChange,
  unreadNotifications,
  bottomInset,
}: BottomNavBarProps) {
  return (
    <View style={[styles.bottomBar, { paddingBottom: Math.max(bottomInset, 12) }]}>
      <NavTabItem
        icon="wallet-outline"
        activeIcon="wallet"
        label="الرئيسية"
        active={currentTab === "home"}
        onPress={() => onTabChange("home")}
      />
      <NavTabItem
        icon="format-list-bulleted"
        activeIcon="format-list-bulleted"
        label="السجل"
        active={currentTab === "activity"}
        onPress={() => onTabChange("activity")}
      />
      <NavTabItem
        icon="bell-outline"
        activeIcon="bell"
        label="الإشعارات"
        badge={unreadNotifications}
        active={currentTab === "notifications"}
        onPress={() => onTabChange("notifications")}
      />
      <NavTabItem
        icon="account-outline"
        activeIcon="account"
        label="حسابي"
        active={currentTab === "account"}
        onPress={() => onTabChange("account")}
      />
    </View>
  );
}

function NavTabItem({
  icon,
  activeIcon,
  label,
  active,
  badge,
  onPress,
}: {
  icon: any;
  activeIcon: any;
  label: string;
  active: boolean;
  badge?: number;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.navItem}>
      <View style={{ position: "relative" }}>
        <MaterialCommunityIcons
          name={active ? activeIcon : icon}
          size={22}
          color={active ? COLORS.primary : COLORS.muted}
        />
        {badge && badge > 0 ? (
          <View style={styles.navBadge}>
            <Text style={styles.navBadgeText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <Text style={[styles.navLabel, active && { color: COLORS.primary, fontWeight: "bold" }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 8,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  navBadge: {
    position: "absolute",
    top: -3,
    right: -6,
    backgroundColor: COLORS.rose,
    borderRadius: 8,
    width: 14,
    height: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  navBadgeText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "bold",
  },
  navLabel: {
    fontSize: 10,
    color: COLORS.muted,
  },
});
