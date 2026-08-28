import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  View,
} from "react-native";

interface AnimatedWalletSvgProps {
  size?: number;
  showRipples?: boolean;
}

export function AnimatedWalletSvg({
  size = 120,
  showRipples = true,
}: AnimatedWalletSvgProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0.75)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const rippleAnim1 = useRef(new Animated.Value(0)).current;
  const rippleAnim2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Natural Floating Animation
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    // 2. Pulse Scale & Neon Glow
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(pulseAnim, {
            toValue: 1.07,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0.75,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    // 3. Staggered Radar Ripple Halo 1
    const ripple1 = Animated.loop(
      Animated.timing(rippleAnim1, {
        toValue: 1,
        duration: 2400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      })
    );

    // 4. Staggered Radar Ripple Halo 2
    const ripple2 = Animated.loop(
      Animated.sequence([
        Animated.delay(1000),
        Animated.timing(rippleAnim2, {
          toValue: 1,
          duration: 2400,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    floatLoop.start();
    pulseLoop.start();
    if (showRipples) {
      ripple1.start();
      ripple2.start();
    }

    return () => {
      floatLoop.stop();
      pulseLoop.stop();
      ripple1.stop();
      ripple2.stop();
    };
  }, [floatAnim, pulseAnim, glowAnim, rippleAnim1, rippleAnim2, showRipples]);

  const rippleScale1 = rippleAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [0.85, 1.55],
  });
  const rippleOpacity1 = rippleAnim1.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.65, 0.25, 0],
  });

  const rippleScale2 = rippleAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [0.85, 1.55],
  });
  const rippleOpacity2 = rippleAnim2.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.65, 0.25, 0],
  });

  return (
    <View style={[styles.container, { width: size * 1.5, height: size * 1.5 }]}>
      {/* Expanding Ambient Neon Ripple Ring 1 */}
      {showRipples && (
        <Animated.View
          style={[
            styles.neonHalo,
            {
              width: size * 1.2,
              height: size * 1.2,
              borderRadius: 38,
              transform: [{ scale: rippleScale1 }],
              opacity: rippleOpacity1,
            },
          ]}
        />
      )}

      {/* Expanding Ambient Neon Ripple Ring 2 */}
      {showRipples && (
        <Animated.View
          style={[
            styles.neonHalo,
            {
              width: size * 1.2,
              height: size * 1.2,
              borderRadius: 38,
              transform: [{ scale: rippleScale2 }],
              opacity: rippleOpacity2,
            },
          ]}
        />
      )}

      {/* Official Vector Logo with Smooth Floating & Glowing Micro-Animations */}
      <Animated.View
        style={{
          transform: [{ translateY: floatAnim }, { scale: pulseAnim }],
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#06B6D4",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.5,
          shadowRadius: 20,
          elevation: 10,
        }}
      >
        <Image
          source={require("../../../assets/logo.png")}
          style={{ width: size, height: size }}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  neonHalo: {
    position: "absolute",
    borderWidth: 2,
    borderColor: "#06B6D4",
    backgroundColor: "rgba(6, 182, 212, 0.08)",
  },
});
