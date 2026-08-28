import React, { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { COLORS } from "../../constants/theme";

export function SplashScreen() {
  const scaleAnim = useRef(new Animated.Value(0.4)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const textTranslateY = useRef(new Animated.Value(25)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // 1. Entrance animation (Logo pops in with smooth spring & fade)
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 40,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      // Text slide-up & fade-in
      Animated.timing(textTranslateY, {
        toValue: 0,
        duration: 800,
        delay: 300,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 800,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // 2. Start continuous breathing pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.06,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, [scaleAnim, opacityAnim, textTranslateY, textOpacity, pulseAnim]);

  return (
    <SafeAreaView style={styles.centerContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Animated Glowing 3D Logo */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }, { scale: pulseAnim }],
          },
        ]}
      >
        <Image
          source={require("../../../assets/logo.png")}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </Animated.View>

      {/* Animated Brand Title & Tagline */}
      <Animated.View
        style={{
          alignItems: "center",
          opacity: textOpacity,
          transform: [{ translateY: textTranslateY }],
        }}
      >
        <Text style={styles.loadingTitle}>وَافِـي | Wafi</Text>
        <Text style={styles.loadingSubtitle}>محفظتك الرقمية الذكية والأكثر أماناً</Text>
      </Animated.View>

      {/* Loading Spinner & Security Badge */}
      <View style={styles.bottomSection}>
        <ActivityIndicator size="small" color={COLORS.primary} />
        <Text style={styles.securityText}>حماية مشفرة 256-bit SSL</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 24,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#0D9488",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  logoImage: {
    width: 110,
    height: 110,
    borderRadius: 26,
  },
  loadingTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: COLORS.ink,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  loadingSubtitle: {
    fontSize: 13,
    color: COLORS.muted,
    fontWeight: "600",
    textAlign: "center",
  },
  bottomSection: {
    position: "absolute",
    bottom: 48,
    alignItems: "center",
    gap: 10,
  },
  securityText: {
    fontSize: 11,
    color: "#94A3B8",
    fontWeight: "500",
  },
});
