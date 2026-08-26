import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { UserProfile } from "../data";
import { COLORS } from "../constants/theme";

interface AccountScreenProps {
  user: UserProfile;
  onLogout: () => void;
}

export function AccountScreen({ user, onLogout }: AccountScreenProps) {
  const isActive = user.status === "active";

  return (
    <ScrollView
      contentContainerStyle={[styles.screenContent, { paddingBottom: 118 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>الملف الشخصي والحساب</Text>

      {/* User Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatarLarge}>
          <Text style={styles.avatarText}>{user.full_name.charAt(0)}</Text>
        </View>
        <Text style={styles.profileName}>{user.full_name}</Text>
        <Text style={styles.profilePhone}>🇾🇪 {user.phone}</Text>

        <View style={styles.statusBadgeRow}>
          <View
            style={[
              styles.statusPill,
              isActive ? styles.statusActive : styles.statusPending,
            ]}
          >
            <Text
              style={[
                styles.statusPillText,
                isActive ? { color: COLORS.primaryDark } : { color: COLORS.amber },
              ]}
            >
              {isActive ? "✓ حساب موثق ونشط" : "⏳ قيد مراجعة المشرف"}
            </Text>
          </View>
        </View>
      </View>

      {/* Account Settings List */}
      <View style={styles.settingsList}>
        <View style={styles.settingsItem}>
          <MaterialCommunityIcons name="shield-check-outline" size={22} color={COLORS.primary} />
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.settingsItemTitle}>أمان الحساب والمصادقة</Text>
            <Text style={styles.settingsItemDesc}>جلسة مشفرة عبر JWT Bearer Token</Text>
          </View>
        </View>

        <View style={styles.settingsItem}>
          <MaterialCommunityIcons name="server-network" size={22} color={COLORS.blue} />
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.settingsItemTitle}>حالة الاتصال بالخادم</Text>
            <Text style={styles.settingsItemDesc}>متصل بنجاح مع Laravel API</Text>
          </View>
        </View>
      </View>

      {/* Logout Button */}
      <Pressable onPress={onLogout} style={styles.logoutBtn}>
        <MaterialCommunityIcons name="logout" size={20} color={COLORS.rose} />
        <Text style={styles.logoutBtnText}>تسجيل الخروج من التطبيق</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    padding: 16,
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "right",
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
    marginTop: 12,
  },
  avatarLarge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "bold",
  },
  profileName: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  profilePhone: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
  },
  statusBadgeRow: {
    marginTop: 8,
  },
  statusPill: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: COLORS.primaryLight,
  },
  statusPending: {
    backgroundColor: COLORS.amberSoft,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: "bold",
  },
  settingsList: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
  },
  settingsItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingsItemTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "right",
  },
  settingsItemDesc: {
    fontSize: 11,
    color: COLORS.muted,
    textAlign: "right",
    marginTop: 1,
  },
  logoutBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.roseSoft,
    paddingVertical: 14,
    borderRadius: 14,
  },
  logoutBtnText: {
    color: COLORS.rose,
    fontSize: 13,
    fontWeight: "bold",
  },
});
