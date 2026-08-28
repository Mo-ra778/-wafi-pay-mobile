import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Haptics from "expo-haptics";
import { UserProfile } from "../../data";
import { COLORS } from "../../constants/theme";
import { BiometricService } from "../../services/biometricService";
import { AuthService } from "../../services/authService";

type Props = {
  visible: boolean;
  user: UserProfile;
  onUnlock: () => void;
  onLogout: () => void;
};

export function AppLockOverlay({ visible, user, onUnlock, onLogout }: Props) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [biometricsAvailable, setBiometricsAvailable] = useState(false);

  // Pulse animation for Fingerprint icon
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!visible) return;

    // Check biometrics availability and auto-prompt
    checkAndPromptBiometrics();

    // Fingerprint pulsating glow effect
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.12,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [visible]);

  const checkAndPromptBiometrics = async () => {
    const supported = await BiometricService.isHardwareSupported();
    const enrolled = await BiometricService.isEnrolled();
    const enabled = await BiometricService.isBiometricLoginEnabled();

    if (supported && enrolled && enabled) {
      setBiometricsAvailable(true);
      // Auto-trigger biometric prompt on lock screen appearance
      handleFingerprintAuth();
    } else {
      setBiometricsAvailable(false);
    }
  };

  const handleFingerprintAuth = async () => {
    setErrorMsg(null);
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    try {
      const auth = await BiometricService.authenticate(
        `تأكيد بصمة الإصبع لفتح محفظة ${user.full_name.split(" ")[0]}`
      );
      if (auth.success) {
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        setPassword("");
        setErrorMsg(null);
        onUnlock();
      } else if (auth.error && auth.error !== "تم إلغاء المصادقة") {
        setErrorMsg(auth.error);
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
      }
    } catch {
      setErrorMsg("تعذرت المصادقة ببصمة الإصبع");
    }
  };

  const handlePasswordUnlock = async () => {
    if (!password.trim()) {
      setErrorMsg("يرجى إدخال كلمة المرور");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg(null);
      await AuthService.login(user.phone, password.trim());
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      setPassword("");
      onUnlock();
    } catch (err: any) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      setErrorMsg(err.message || "كلمة المرور غير صحيحة");
    } finally {
      setLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="fade" transparent={false}>
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.lockBadge}>
            <MaterialCommunityIcons name="shield-lock" size={20} color={COLORS.primary} />
            <Text style={styles.lockBadgeText}>قفل الأمان المصرفي</Text>
          </View>
        </View>

        {/* User Greeting & Avatar */}
        <View style={styles.centerContent}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarLetter}>{user.full_name.charAt(0)}</Text>
          </View>

          <Text style={styles.welcomeText}>مرحباً بك مجدداً</Text>
          <Text style={styles.userNameText}>{user.full_name}</Text>
          <Text style={styles.phoneText}>🇾🇪 {user.phone}</Text>

          {/* Fingerprint Quick Action */}
          {biometricsAvailable && (
            <View style={styles.biometricSection}>
              <Pressable
                onPress={handleFingerprintAuth}
                style={({ pressed }) => [
                  styles.fingerprintBtn,
                  pressed && { transform: [{ scale: 0.95 }] },
                ]}
              >
                <Animated.View
                  style={[
                    styles.fingerprintIconContainer,
                    { transform: [{ scale: pulseAnim }] },
                  ]}
                >
                  <MaterialCommunityIcons
                    name="fingerprint"
                    size={48}
                    color="#FFFFFF"
                  />
                </Animated.View>
              </Pressable>
              <Text style={styles.fingerprintPromptText}>
                المس مستشعر البصمة أو اضغط لفتح المحفظة
              </Text>
            </View>
          )}

          {/* Error Message Banner */}
          {errorMsg && (
            <View style={styles.errorCard}>
              <MaterialCommunityIcons name="alert-circle" size={18} color={COLORS.rose} />
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          )}

          {/* Password Input Alternative */}
          <View style={styles.passwordSection}>
            <Text style={styles.passwordLabel}>أو أدخل كلمة المرور</Text>
            <View style={styles.inputRow}>
              <TextInput
                placeholder="كلمة المرور"
                placeholderTextColor="#94A3B8"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  setErrorMsg(null);
                }}
                secureTextEntry
                style={styles.textInput}
                onSubmitEditing={handlePasswordUnlock}
              />
              <MaterialCommunityIcons
                name="lock-outline"
                size={20}
                color={COLORS.primary}
                style={{ marginLeft: 8 }}
              />
            </View>

            <Pressable
              onPress={handlePasswordUnlock}
              disabled={loading}
              style={[styles.unlockBtn, loading && { opacity: 0.7 }]}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.unlockBtnText}>فتح المحفظة</Text>
              )}
            </Pressable>
          </View>
        </View>

        {/* Footer: Switch Account / Logout */}
        <View style={styles.footer}>
          <Pressable onPress={onLogout} style={styles.logoutLink}>
            <MaterialCommunityIcons name="account-switch-outline" size={18} color={COLORS.rose} />
            <Text style={styles.logoutLinkText}>تسجيل الخروج أو تبديل الحساب</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 24,
    justifyContent: "space-between",
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    paddingBottom: 30,
  },
  header: {
    alignItems: "center",
  },
  lockBadge: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.primaryLight,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  lockBadgeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primaryDark,
  },
  centerContent: {
    alignItems: "center",
    width: "100%",
  },
  avatarCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  avatarLetter: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "bold",
  },
  welcomeText: {
    fontSize: 14,
    color: COLORS.muted,
    marginBottom: 2,
  },
  userNameText: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "center",
  },
  phoneText: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
    marginBottom: 20,
  },
  biometricSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  fingerprintBtn: {
    padding: 8,
  },
  fingerprintIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  fingerprintPromptText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.primaryDark,
    marginTop: 10,
    textAlign: "center",
  },
  errorCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: COLORS.roseSoft,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    gap: 8,
    marginBottom: 14,
    width: "100%",
    maxWidth: 320,
  },
  errorText: {
    color: COLORS.rose,
    fontSize: 12,
    fontWeight: "bold",
  },
  passwordSection: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  passwordLabel: {
    fontSize: 11,
    fontWeight: "bold",
    color: COLORS.muted,
    textAlign: "right",
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 46,
    marginBottom: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.ink,
    textAlign: "right",
  },
  unlockBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  unlockBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  footer: {
    alignItems: "center",
  },
  logoutLink: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  logoutLinkText: {
    color: COLORS.rose,
    fontSize: 12,
    fontWeight: "bold",
  },
});
