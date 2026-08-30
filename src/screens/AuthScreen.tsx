import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthService } from "../services/authService";
import { BiometricService } from "../services/biometricService";
import { AlertModal } from "../components/common/AlertModal";
import { LoadingOverlay } from "../components/common/LoadingOverlay";
import { EmailOtpVerificationModal } from "../components/modals/EmailOtpVerificationModal";
import { ForgotPasswordModal } from "../components/modals/ForgotPasswordModal";
import { AlertModalState, UserProfile } from "../types";
import { ServerSettingsModal } from "../components/modals/ServerSettingsModal";
import { api, CLOUD_API_URL, LOCAL_API_URL } from "../services/api";

// Color Palette for Modern FinTech / Neo-Bank
const THEME = {
  heroBg: "#064D45",
  heroGradient: "#043A35",
  primary: "#087367",
  primaryHover: "#075B51",
  accent: "#129E83",
  gold: "#C89A52",
  surface: "#FFFEFA",
  bg: "#F7F6F1",
  ink: "#183C35",
  inkSecondary: "#3E5B53",
  muted: "#71746D",
  border: "#E5DED2",
  borderFocus: "#087367",
  inputBg: "#FBFAF6",
  rose: "#E11D48",
  roseSoft: "#FFE4E6",
  tealSoft: "#CCFBF1",
  emeraldSoft: "#D1FAE5",

};

type Props = {
  onSuccess: (user: UserProfile) => void;
};

export default function AuthScreen({ onSuccess }: Props) {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverModalVisible, setServerModalVisible] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [biometricLabel, setBiometricLabel] = useState("المصادقة الحيوية");
  const [emailOtpModalVisible, setEmailOtpModalVisible] = useState(false);
  const [forgotPasswordModalVisible, setForgotPasswordModalVisible] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [currentBaseUrl, setCurrentBaseUrl] = useState(api.getBaseUrl());
  const [switchFeedback, setSwitchFeedback] = useState<string | null>(null);

  // Logo floating and breathing animation
  const logoScale = useRef(new Animated.Value(0.7)).current;
  const logoFloat = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    api.loadSavedUrl().then((url) => {
      setCurrentBaseUrl(url);
    });
  }, []);

  const handleSwitchOnline = async () => {
    haptic("success");
    await api.setOnlineMode();
    setCurrentBaseUrl(CLOUD_API_URL);
    setSwitchFeedback("متصل بالسيرفر السحابي (أونلاين)");
    setTimeout(() => setSwitchFeedback(null), 3000);
  };

  const handleSwitchOffline = async () => {
    haptic("light");
    await api.setOfflineMode();
    setCurrentBaseUrl(LOCAL_API_URL);
    setSwitchFeedback("متصل بالسيرفر المحلي (أوفلاين)");
    setTimeout(() => setSwitchFeedback(null), 3000);
  };

  useEffect(() => {
    // 1. Entrance spring
    Animated.spring(logoScale, {
      toValue: 1,
      tension: 40,
      friction: 5,
      useNativeDriver: true,
    }).start();

    // 2. Continuous subtle floating effect
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(logoFloat, {
          toValue: -6,
          duration: 1600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(logoFloat, {
          toValue: 0,
          duration: 1600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    floatLoop.start();
    return () => floatLoop.stop();
  }, [logoScale, logoFloat]);

  useEffect(() => {
    checkBiometrics();
  }, []);

  const checkBiometrics = async () => {
    try {
      const isEnabled = await BiometricService.isBiometricLoginEnabled();
      if (isEnabled) {
        setBiometricEnabled(true);
        const label = await BiometricService.getBiometricLabel();
        setBiometricLabel(label);
        const savedPhone = await BiometricService.getSavedBiometricPhone();
        if (savedPhone) {
          setPhone(savedPhone);
        }
      }
    } catch {
      // Ignore
    }
  };

  // Custom Alert Modal State
  const [alertState, setAlertState] = useState<AlertModalState>({
    visible: false,
    type: "error",
    title: "",
    message: "",
  });

  const showAlert = (
    type: "error" | "success" | "warning" | "info",
    title: string,
    message: string,
    buttonText?: string,
    onConfirm?: () => void,
  ) => {
    setAlertState({
      visible: true,
      type,
      title,
      message,
      buttonText,
      onConfirm,
    });
  };

  const haptic = (type: "light" | "success" | "error" = "light") => {
    if (Platform.OS !== "web") {
      if (type === "success")
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      else if (type === "error")
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleBiometricLogin = async () => {
    try {
      const auth = await BiometricService.authenticate("تسجيل الدخول إلى محفظة وافي");
      if (!auth.success) {
        if (auth.error && auth.error !== "تم إلغاء المصادقة") {
          showAlert("error", "فشلت المصادقة", auth.error);
        }
        return;
      }

      setLoading(true);
      const isAuth = await AuthService.isAuthenticated();
      if (isAuth) {
        try {
          const profile = await AuthService.getProfile();
          haptic("success");
          onSuccess(profile);
          return;
        } catch {
          // Token expired or server unreachable
        }
      }

      // Check cached user
      const cached = await AuthService.getCachedUser();
      if (cached) {
        haptic("success");
        onSuccess(cached);
      } else {
        showAlert(
          "info",
          "تأكيد كلمة المرور مطلوب",
          "يرجى تسجيل الدخول بكلمة المرور مرة واحدة لحفظ الجلسة في محفظتك."
        );
      }
    } catch (err: any) {
      showAlert("error", "خطأ في تسجيل الدخول", err.message || "حدث خطأ غير متوقع.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!phone.trim() || !password) {
      haptic("error");
      showAlert(
        "warning",
        "بيانات ناقصة",
        "يرجى إدخال رقم الهاتف أو البريد الإلكتروني وكلمة المرور.",
      );
      return;
    }
    try {
      setLoading(true);
      const res = await AuthService.login(phone.trim(), password);
      haptic("success");
      onSuccess(res.user);
    } catch (err: any) {
      haptic("error");
      showAlert(
        "error",
        "فشل تسجيل الدخول",
        err.message || "رقم الهاتف/البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!fullName.trim() || !phone.trim() || !password) {
      haptic("error");
      showAlert(
        "warning",
        "بيانات ناقصة",
        "يرجى تعبئة كافة الحقول المطلوبة بالكامل.",
      );
      return;
    }
    if (fullName.trim().split(/\s+/).length < 3) {
      haptic("error");
      showAlert(
        "warning",
        "الاسم غير مكتمل",
        "يرجى إدخال الاسم الثلاثي أو الرباعي على الأقل كما في الهوية.",
      );
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      haptic("error");
      showAlert(
        "warning",
        "البريد الإلكتروني مطلوب",
        "يرجى إدخال بريد إلكتروني صحيح لتفعيل واستلام إشعارات حسابك.",
      );
      return;
    }
    if (password.length < 6) {
      haptic("error");
      showAlert(
        "warning",
        "كلمة المرور قصيرة",
        "يجب ألا تقل كلمة المرور عن 6 خانات.",
      );
      return;
    }
    if (password !== confirmPassword) {
      haptic("error");
      showAlert(
        "warning",
        "عدم تطابق كلمة المرور",
        "تأكيد كلمة المرور غير متطابق مع كلمة المرور المدخلة.",
      );
      return;
    }

    try {
      setLoading(true);
      const res = await AuthService.register({
        full_name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        password,
        password_confirmation: confirmPassword,
      });

      haptic("success");
      setRegisteredEmail(email.trim());
      setEmailOtpModalVisible(true);
    } catch (err: any) {
      haptic("error");
      showAlert(
        "error",
        "تعذر إنشاء الحساب",
        err.message || "فشلت عملية إنشاء الحساب، يرجى المحاولة لاحقاً.",
      );
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = () => {
    setPhone("777111222");
    setPassword("user123");
    haptic();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* HERO HEADER SECTION */}
        <View style={[styles.heroSection, { paddingTop: Math.max(insets.top + 12, Platform.OS === "android" ? 28 : 20) }]}>
          {/* TOP SERVER MODE DUAL SWITCHER (Online vs Offline) */}
          <View style={styles.topServerSwitcherRow}>
            {/* Advanced Settings Modal Button */}
            <Pressable
              onPress={() => setServerModalVisible(true)}
              style={styles.serverSettingsIconBtn}
              hitSlop={10}
            >
              <MaterialCommunityIcons name="cog-outline" size={18} color="#E2E8F0" />
            </Pressable>

            {/* Online / Offline Dual Button Segment */}
            <View style={styles.serverModePillsContainer}>
              {/* Online Button */}
              <Pressable
                onPress={handleSwitchOnline}
                style={[
                  styles.serverModePill,
                  currentBaseUrl.startsWith("https://ewallet-core-platform.vercel.app") &&
                    styles.serverModePillActiveOnline,
                ]}
              >
                <MaterialCommunityIcons
                  name="cloud-check"
                  size={15}
                  color={
                    currentBaseUrl.startsWith("https://ewallet-core-platform.vercel.app")
                      ? "#FFFFFF"
                      : "#A7F3D0"
                  }
                />
                <Text
                  style={[
                    styles.serverModePillText,
                    currentBaseUrl.startsWith("https://ewallet-core-platform.vercel.app") &&
                      styles.serverModePillTextActive,
                  ]}
                >
                  أونلاين (سحابي)
                </Text>
                {currentBaseUrl.startsWith("https://ewallet-core-platform.vercel.app") && (
                  <View style={styles.activeDotOnline} />
                )}
              </Pressable>

              {/* Offline / Local Button */}
              <Pressable
                onPress={handleSwitchOffline}
                style={[
                  styles.serverModePill,
                  !currentBaseUrl.startsWith("https://ewallet-core-platform.vercel.app") &&
                    styles.serverModePillActiveOffline,
                ]}
              >
                <MaterialCommunityIcons
                  name="lan-connect"
                  size={15}
                  color={
                    !currentBaseUrl.startsWith("https://ewallet-core-platform.vercel.app")
                      ? "#FFFFFF"
                      : "#FDE68A"
                  }
                />
                <Text
                  style={[
                    styles.serverModePillText,
                    !currentBaseUrl.startsWith("https://ewallet-core-platform.vercel.app") &&
                      styles.serverModePillTextActive,
                  ]}
                >
                  أوفلاين (محلي)
                </Text>
                {!currentBaseUrl.startsWith("https://ewallet-core-platform.vercel.app") && (
                  <View style={styles.activeDotOffline} />
                )}
              </Pressable>
            </View>
          </View>

          {/* Toast / Feedback Banner on Mode Switch */}
          {switchFeedback && (
            <View style={styles.feedbackBanner}>
              <MaterialCommunityIcons name="check-circle" size={13} color="#A7F3D0" />
              <Text style={styles.feedbackBannerText}>{switchFeedback}</Text>
            </View>
          )}

          <View style={styles.decorCircle1} />
          <View style={styles.decorCircle2} />

          <Animated.View
            style={{
              transform: [{ scale: logoScale }, { translateY: logoFloat }],
            }}
          >
            <Image
              source={require("../../assets/logo.png")}
              style={{ width: 84, height: 84, borderRadius: 22, marginBottom: 12 }}
              resizeMode="contain"
            />
          </Animated.View>

          <Text style={styles.brandTitle}>وَافِـي | Wafi</Text>
          <Text style={styles.brandTagline}>
            محفظتك الرقمية الذكية والأكثر أماناً للمدفوعات والحوالات الفورية
          </Text>

          {/* Quick Value Props Banner */}
          <View style={styles.badgeRow}>
            <View style={styles.featurePill}>
              <MaterialCommunityIcons
                name="shield-check"
                size={14}
                color="#A7F3D0"
              />
              <Text style={styles.featurePillText}>أمان مصرفي 256-bit</Text>
            </View>
            <View style={styles.featurePill}>
              <MaterialCommunityIcons
                name="lightning-bolt"
                size={14}
                color="#FDE68A"
              />
              <Text style={styles.featurePillText}>حوالات فورية</Text>
            </View>
            <View style={styles.featurePill}>
              <MaterialCommunityIcons
                name="swap-horizontal"
                size={14}
                color="#93C5FD"
              />
              <Text style={styles.featurePillText}>4 عملات رئيسية</Text>
            </View>
          </View>
        </View>

        {/* FLOATING CARD SHEET */}
        <View style={styles.cardSheet}>
          {/* SEGMENTED TAB SWITCHER */}
          <View style={styles.tabContainer}>
            <Pressable
              onPress={() => {
                haptic();
                setMode("login");
              }}
              style={[
                styles.tabButton,
                mode === "login" && styles.tabButtonActive,
              ]}
            >
              <MaterialCommunityIcons
                name="login-variant"
                size={18}
                color={mode === "login" ? THEME.primaryHover : THEME.muted}
              />
              <Text
                style={[
                  styles.tabText,
                  mode === "login" && styles.tabTextActive,
                ]}
              >
                تسجيل الدخول
              </Text>
            </Pressable>

            <Pressable
              onPress={() => {
                haptic();
                setMode("register");
              }}
              style={[
                styles.tabButton,
                mode === "register" && styles.tabButtonActive,
              ]}
            >
              <MaterialCommunityIcons
                name="account-plus-outline"
                size={18}
                color={mode === "register" ? THEME.primaryHover : THEME.muted}
              />
              <Text
                style={[
                  styles.tabText,
                  mode === "register" && styles.tabTextActive,
                ]}
              >
                حساب جديد
              </Text>
            </Pressable>
          </View>

          {/* FORM FIELDS */}
          <View style={styles.formBody}>
            {/* FULL NAME (Register Only) */}
            {mode === "register" && (
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>
                  الاسم الرباعي (مطابق للهوية الرسمية) *
                </Text>
                <View style={styles.inputContainer}>
                  <MaterialCommunityIcons
                    name="account-outline"
                    size={20}
                    color={THEME.primary}
                    style={styles.fieldIcon}
                  />
                  <TextInput
                    placeholder="مثال: سالم عبد الله أحمد باوزير"
                    placeholderTextColor="#94A3B8"
                    value={fullName}
                    onChangeText={setFullName}
                    selectionColor={THEME.primary}
                    style={styles.textInput}
                  />
                </View>
              </View>
            )}

            {/* DUAL LOGIN INPUT (Phone or Email) vs REGISTER FIELDS */}
            {mode === "login" ? (
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>رقم الجوال أو البريد الإلكتروني *</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    placeholder="77XXXXXXX أو user@example.com"
                    placeholderTextColor="#94A3B8"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="default"
                    autoCapitalize="none"
                    autoCorrect={false}
                    selectionColor={THEME.primary}
                    style={[styles.textInput, { textAlign: "left", flex: 1 }]}
                  />
                  <MaterialCommunityIcons
                    name={phone.includes("@") ? "email-outline" : "cellphone-text"}
                    size={20}
                    color={THEME.primary}
                    style={styles.fieldIcon}
                  />
                </View>
              </View>
            ) : (
              <>
                {/* PHONE NUMBER FIELD (Register) */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>رقم الجوال *</Text>
                  <View style={styles.inputContainer}>
                    <View style={styles.countryCodeBadge}>
                      <Text style={styles.flagEmoji}>🇾🇪</Text>
                      <Text style={styles.countryCodeText}>+967</Text>
                    </View>
                    <TextInput
                      placeholder="77XXXXXXX"
                      placeholderTextColor="#94A3B8"
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                      selectionColor={THEME.primary}
                      style={[styles.textInput, { textAlign: "left", flex: 1 }]}
                    />
                    <MaterialCommunityIcons
                      name="phone-outline"
                      size={20}
                      color={THEME.primary}
                      style={styles.fieldIcon}
                    />
                  </View>
                </View>

                {/* EMAIL FIELD (Register) */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>البريد الإلكتروني للتفعيل *</Text>
                  <View style={styles.inputContainer}>
                    <MaterialCommunityIcons
                      name="email-outline"
                      size={20}
                      color={THEME.primary}
                      style={styles.fieldIcon}
                    />
                    <TextInput
                      placeholder="salem@example.com"
                      placeholderTextColor="#94A3B8"
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      selectionColor={THEME.primary}
                      style={[styles.textInput, { textAlign: "left" }]}
                    />
                  </View>
                </View>
              </>
            )}

            {/* PASSWORD FIELD */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>كلمة المرور *</Text>
                {mode === "login" && (
                  <Pressable
                    onPress={() => {
                      haptic();
                      setForgotPasswordModalVisible(true);
                    }}
                  >
                    <Text style={styles.forgotText}>نسيت كلمة المرور؟</Text>
                  </Pressable>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                >
                  <MaterialCommunityIcons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color={THEME.muted}
                  />
                </Pressable>
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor="#94A3B8"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  selectionColor={THEME.primary}
                  style={[styles.textInput, { flex: 1 }]}
                />
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={20}
                  color={THEME.primary}
                  style={styles.fieldIcon}
                />
              </View>
            </View>

            {/* CONFIRM PASSWORD (Register Only) */}
            {mode === "register" && (
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>تأكيد كلمة المرور *</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    placeholder="••••••••"
                    placeholderTextColor="#94A3B8"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showPassword}
                    selectionColor={THEME.primary}
                    style={[styles.textInput, { flex: 1 }]}
                  />
                  <MaterialCommunityIcons
                    name="shield-lock-outline"
                    size={20}
                    color={THEME.primary}
                    style={styles.fieldIcon}
                  />
                </View>
              </View>
            )}

            {/* SUBMIT BUTTON */}
            <Pressable
              onPress={mode === "login" ? handleLogin : handleRegister}
              disabled={loading}
              style={[styles.primaryButton, loading && styles.buttonDisabled]}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <View style={styles.btnContent}>
                  <Text style={styles.primaryBtnText}>
                    {mode === "login"
                      ? "دخول إلى المحفظة"
                      : "إنشاء الحساب والموافقة"}
                  </Text>
                  <MaterialCommunityIcons
                    name={mode === "login" ? "arrow-left-bold" : "check-circle"}
                    size={18}
                    color="#FFFFFF"
                  />
                </View>
              )}
            </Pressable>

            {/* BIOMETRIC QUICK LOGIN BUTTON */}
            {mode === "login" && biometricEnabled && (
              <Pressable
                onPress={handleBiometricLogin}
                disabled={loading}
                style={styles.biometricButton}
              >
                <MaterialCommunityIcons
                  name="fingerprint"
                  size={24}
                  color={THEME.primary}
                />
                <Text style={styles.biometricBtnText}>
                  تسجيل الدخول السريع عبر بصمة الإصبع
                </Text>
              </Pressable>
            )}

            {/* QUICK DEMO LOGIN BUTTON (Login Only) */}
            {mode === "login" && (
              <Pressable onPress={fillDemoAccount} style={styles.demoCard}>
                <View style={styles.demoIcon}>
                  <MaterialCommunityIcons
                    name="lightning-bolt"
                    size={18}
                    color={THEME.gold}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.demoTitle}>
                    تجربة سريعة (حساب تجريبي مفعل)
                  </Text>
                  <Text style={styles.demoSubtitle}>
                    اضغط هنا لملء بيانات: 777111222 / user123
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-left"
                  size={20}
                  color={THEME.muted}
                />
              </Pressable>
            )}

            {/* TOGGLE MODE FOOTER */}
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>
                {mode === "login"
                  ? "ليس لديك حساب في المحفظة؟"
                  : "لديك حساب بالفعل؟"}
              </Text>
              <Pressable
                onPress={() => {
                  haptic();
                  setMode(mode === "login" ? "register" : "login");
                }}
              >
                <Text style={styles.switchLink}>
                  {mode === "login"
                    ? " افتح حساب جديد مجاناً"
                    : " سجّل دخولك هنا"}
                </Text>
              </Pressable>
            </View>

            {/* SECURITY TRUST BADGE */}
            <View style={styles.trustBadge}>
              <MaterialCommunityIcons
                name="lock-check"
                size={16}
                color={THEME.muted}
              />
              <Text style={styles.trustText}>
                نظام مشفر ومحمي وفق بروتوكولات الأمان المصرفي الدولية
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Cross-Platform Alert / Error Modal */}
      <AlertModal
        state={alertState}
        onClose={() => setAlertState((prev) => ({ ...prev, visible: false }))}
      />

      {/* Server API Settings Modal */}
      <ServerSettingsModal
        visible={serverModalVisible}
        onClose={() => setServerModalVisible(false)}
      />

      {/* Floating Animated Logo Loading Overlay */}
      <LoadingOverlay
        visible={loading}
        title={mode === "login" ? "جاري تسجيل الدخول بأمان..." : "جاري تسجيل طلب الحساب..."}
        message="يرجى الانتظار، جاري تشفير وتوثيق البيانات في منظومة وافي..."
      />

      {/* Email OTP Verification Modal */}
      <EmailOtpVerificationModal
        visible={emailOtpModalVisible}
        email={registeredEmail || email}
        phone={phone}
        onClose={() => {
          setEmailOtpModalVisible(false);
          setMode("login");
        }}
        onVerified={(verifiedUser) => {
          setEmailOtpModalVisible(false);
          if (verifiedUser) {
            onSuccess(verifiedUser);
          } else {
            setMode("login");
            showAlert(
              "success",
              "تم تفعيل البريد الإلكتروني",
              "تم التحقق من بريدك وتفعيل حسابك بنجاح. يمكنك الآن تسجيل الدخول إلى محفظتك."
            );
          }
        }}
      />

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        visible={forgotPasswordModalVisible}
        initialIdentifier={phone.trim()}
        onClose={() => setForgotPasswordModalVisible(false)}
        onSuccess={(msg) => {
          setForgotPasswordModalVisible(false);
          setMode("login");
          showAlert("success", "تم تغيير كلمة المرور بنجاح", msg);
        }}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.heroBg,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: THEME.bg,
  },

  // HERO SECTION
  heroSection: {
    paddingTop: Platform.OS === "ios" ? 48 : 32,
    paddingHorizontal: 20,
    paddingBottom: 28,
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    backgroundColor: THEME.heroBg,
  },
  // TOP SERVER MODE SWITCHER
  topServerSwitcherRow: {
    width: "100%",
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    zIndex: 20,
  },
  serverModePillsContainer: {
    flexDirection: "row-reverse",
    backgroundColor: "rgba(0, 0, 0, 0.22)",
    padding: 3,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    gap: 4,
  },
  serverModePill: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 18,
    gap: 6,
  },
  serverModePillActiveOnline: {
    backgroundColor: "#0D9488",
    shadowColor: "#0D9488",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  serverModePillActiveOffline: {
    backgroundColor: "#D97706",
    shadowColor: "#D97706",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  serverModePillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#E2E8F0",
  },
  serverModePillTextActive: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  activeDotOnline: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#34D399",
  },
  activeDotOffline: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FDE68A",
  },
  serverSettingsIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },

  feedbackBanner: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(13, 148, 136, 0.25)",
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(167, 243, 208, 0.3)",
    marginBottom: 12,
    zIndex: 15,
  },
  feedbackBannerText: {
    color: "#A7F3D0",
    fontSize: 11,
    fontWeight: "600",
  },
  decorCircle1: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    top: -60,
    right: -40,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  decorCircle2: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    bottom: -40,
    left: -30,
    backgroundColor: "rgba(13, 148, 136, 0.2)",
  },
  logoBadge: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.3)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    letterSpacing: 0.3,
  },
  brandTagline: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginTop: 4,
    maxWidth: 280,
    lineHeight: 18,
  },
  badgeRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 16,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  featurePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 20,
  },
  featurePillText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },

  // CARD SHEET
  cardSheet: {
    backgroundColor: THEME.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },

  // SEGMENTED TABS
  tabContainer: {
    flexDirection: "row-reverse",
    backgroundColor: "#F0EEE7",
    borderRadius: 15,
    padding: 4,
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
  },
  tabButtonActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: THEME.muted,
  },
  tabTextActive: {
    color: THEME.primaryHover,
    fontWeight: "bold",
  },

  // FORM
  formBody: {
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: THEME.ink,
    textAlign: "right",
  },
  forgotText: {
    fontSize: 11,
    fontWeight: "600",
    color: THEME.primary,
  },
  inputContainer: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: THEME.inputBg,
    borderWidth: 1.5,
    borderColor: THEME.border,
    borderRadius: 15,
    paddingHorizontal: 12,
    minHeight: 54,
  },
  fieldIcon: {
    marginLeft: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: THEME.ink,
    textAlign: "right",
    paddingVertical: 12,
  },
  countryCodeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFFFF",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.border,
    marginRight: 8,
  },
  flagEmoji: {
    fontSize: 14,
  },
  countryCodeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: THEME.ink,
  },
  eyeBtn: {
    padding: 6,
  },

  // PRIMARY SUBMIT BUTTON
  primaryButton: {
    backgroundColor: THEME.primary,
    height: 54,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
    shadowColor: THEME.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  btnContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
    letterSpacing: 0.3,
  },

  // BIOMETRIC QUICK LOGIN BUTTON
  biometricButton: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0FDF4",
    borderWidth: 1.5,
    borderColor: "#BBF7D0",
    borderRadius: 16,
    paddingVertical: 13,
    paddingHorizontal: 16,
    gap: 10,
    marginTop: 8,
  },
  biometricBtnText: {
    color: THEME.primary,
    fontSize: 14,
    fontWeight: "bold",
  },

  // DEMO QUICK FILL CARD
  demoCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#FFFBEB",
    borderWidth: 1,
    borderColor: "#FDE68A",
    borderRadius: 14,
    padding: 12,
    gap: 10,
    marginTop: 4,
  },
  demoIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FEF3C7",
    justifyContent: "center",
    alignItems: "center",
  },
  demoTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#92400E",
    textAlign: "right",
  },
  demoSubtitle: {
    fontSize: 10,
    color: "#B45309",
    textAlign: "right",
    marginTop: 1,
  },

  // FOOTER
  footerRow: {
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    color: THEME.muted,
  },
  switchLink: {
    fontSize: 12,
    fontWeight: "bold",
    color: THEME.primary,
  },

  // TRUST BADGE
  trustBadge: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: THEME.border,
  },
  trustText: {
    fontSize: 10,
    color: THEME.muted,
    textAlign: "center",
  },
});
