import React, { useEffect, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Haptics from "expo-haptics";
import { UserProfile } from "../data";
import { COLORS } from "../constants/theme";
import { api } from "../services/api";
import { BiometricService } from "../services/biometricService";
import { NotificationService } from "../services/notificationService";
import { ServerSettingsModal } from "../components/modals/ServerSettingsModal";
import { AlertModal } from "../components/common/AlertModal";
import { AlertModalState } from "../types";

interface AccountScreenProps {
  user: UserProfile;
  onLogout: () => void;
  onRefreshData?: () => void;
}

export function AccountScreen({ user, onLogout, onRefreshData }: AccountScreenProps) {
  const [serverModalVisible, setServerModalVisible] = useState(false);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [biometricSupported, setBiometricSupported] = useState(false);
  const [biometricLabel, setBiometricLabel] = useState("المصادقة الحيوية");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const [alertState, setAlertState] = useState<AlertModalState>({
    visible: false,
    type: "info",
    title: "",
    message: "",
  });

  const isActive = user.status === "active";
  const [currentBaseUrl, setCurrentBaseUrl] = useState(api.getBaseUrl());

  useEffect(() => {
    loadSettings();
    api.loadSavedUrl().then((url) => setCurrentBaseUrl(url));
  }, [user]);

  const loadSettings = async () => {
    const supported = await BiometricService.isHardwareSupported();
    setBiometricSupported(supported);
    if (supported) {
      const label = await BiometricService.getBiometricLabel();
      setBiometricLabel(label);
      const isEnabled = await BiometricService.isBiometricLoginEnabled();
      setBiometricsEnabled(isEnabled);
    }
    const notifs = await NotificationService.areNotificationsEnabled();
    setNotificationsEnabled(notifs);
  };

  const handleToggleBiometrics = async (value: boolean) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (value) {
      // User wants to enable biometrics -> prompt to authenticate now to verify
      const auth = await BiometricService.authenticate("قم بتأكيد هويتك لتفعيل الدخول بالبصمة");
      if (auth.success) {
        await BiometricService.setBiometricLoginEnabled(true, user.phone);
        setBiometricsEnabled(true);
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        setAlertState({
          visible: true,
          type: "success",
          title: "تم تفعيل البصمة بنجاح",
          message: "يمكنك الآن تسجيل الدخول السريع لمحفظتك باستخدام بصمة الإصبع أو الوجه.",
        });
      } else {
        setAlertState({
          visible: true,
          type: "error",
          title: "فشل التحقق",
          message: auth.error || "لم نتمكن من التحقق من البصمة.",
        });
      }
    } else {
      // Disable biometrics
      await BiometricService.setBiometricLoginEnabled(false);
      setBiometricsEnabled(false);
    }
  };

  const handleToggleNotifications = async (value: boolean) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (value) {
      const granted = await NotificationService.requestPermissions();
      if (granted) {
        setNotificationsEnabled(true);
        await NotificationService.scheduleLocalNotification({
          title: "💳 تم تفعيل التنبيهات المصرفية",
          body: "ستتلقى إشعارات فورية بكافة الحركات المالية وأكواد الـ OTP لحسابك.",
        });
      } else {
        setAlertState({
          visible: true,
          type: "warning",
          title: "إذن الإشعارات مطلوب",
          message: "يرجى منح صلاحية الإشعارات من إعدادات الهاتف لتلقي تنبيهات العمليات والـ OTP فورياً.",
        });
        setNotificationsEnabled(false);
      }
    } else {
      await NotificationService.setNotificationsEnabled(false);
      setNotificationsEnabled(false);
    }
  };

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

      {/* Settings Section: Security & Biometrics */}
      <Text style={styles.sectionHeaderTitle}>الأمان والمصادقة</Text>
      <View style={styles.settingsList}>
        {/* Biometric Toggle */}
        <View style={styles.settingsItem}>
          <MaterialCommunityIcons
            name="fingerprint"
            size={24}
            color={biometricsEnabled ? COLORS.primary : COLORS.muted}
          />
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.settingsItemTitle}>بصمة الإصبع (Fingerprint)</Text>
            <Text style={styles.settingsItemDesc}>
              {biometricSupported
                ? "دخول فوري وتأكيد سريع للعمليات دون كتابة كلمة المرور"
                : "الجهاز لا يدعم مستشعر بصمة الإصبع"}
            </Text>
          </View>
          {biometricSupported && (
            <Switch
              value={biometricsEnabled}
              onValueChange={handleToggleBiometrics}
              trackColor={{ false: "#E2E8F0", true: COLORS.primaryLight }}
              thumbColor={biometricsEnabled ? COLORS.primary : "#94A3B8"}
            />
          )}
        </View>

        {/* Push Notifications Toggle */}
        <View style={styles.settingsItem}>
          <MaterialCommunityIcons
            name="bell-ring-outline"
            size={22}
            color={notificationsEnabled ? COLORS.primary : COLORS.muted}
          />
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.settingsItemTitle}>التنبيهات والإشعارات اللحظية</Text>
            <Text style={styles.settingsItemDesc}>إشعار فوري عند استلام تحويل، إيداع، أو سحب OTP</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={handleToggleNotifications}
            trackColor={{ false: "#E2E8F0", true: COLORS.primaryLight }}
            thumbColor={notificationsEnabled ? COLORS.primary : "#94A3B8"}
          />
        </View>

        {/* Server Endpoint Settings */}
        <Pressable
          onPress={() => setServerModalVisible(true)}
          style={({ pressed }) => [styles.settingsItem, pressed && { backgroundColor: "#F8FAFC" }]}
        >
          <MaterialCommunityIcons name="server-network" size={22} color={COLORS.blue} />
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.settingsItemTitle}>عنوان خادم الـ API (Laravel)</Text>
            <Text style={styles.settingsItemDesc} numberOfLines={1}>{currentBaseUrl}</Text>
          </View>
          <View style={styles.editPill}>
            <Text style={styles.editPillText}>تعديل / فحص</Text>
          </View>
        </Pressable>
      </View>

      {/* Logout Button */}
      <Pressable onPress={onLogout} style={styles.logoutBtn}>
        <MaterialCommunityIcons name="logout" size={20} color={COLORS.rose} />
        <Text style={styles.logoutBtnText}>تسجيل الخروج من التطبيق</Text>
      </Pressable>

      {/* Server Settings Modal */}
      <ServerSettingsModal
        visible={serverModalVisible}
        onClose={() => setServerModalVisible(false)}
        onSaved={() => {
          setCurrentBaseUrl(api.getBaseUrl());
          if (onRefreshData) onRefreshData();
        }}
      />

      {/* Alert Modal */}
      <AlertModal
        state={alertState}
        onClose={() => setAlertState((prev) => ({ ...prev, visible: false }))}
      />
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
  sectionHeaderTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: COLORS.muted,
    textAlign: "right",
    marginBottom: 8,
    marginRight: 4,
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
  editPill: {
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  editPillText: {
    fontSize: 10,
    fontWeight: "bold",
    color: COLORS.blue,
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
