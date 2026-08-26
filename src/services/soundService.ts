import { Platform } from "react-native";
import * as Haptics from "expo-haptics";

/**
 * Audio Chime Tone Generator & Haptic Feedback for Incoming Notifications
 */
export class SoundService {
  /**
   * Play a clean, premium FinTech notification chime sound
   */
  static playNotificationSound() {
    try {
      // Haptic Vibration feedback on Mobile Devices
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }

      // Web Audio API Synthesizer (Zero asset download required, crystal clear audio chime)
      if (typeof window !== "undefined" && (window.AudioContext || (window as any).webkitAudioContext)) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();

        const now = ctx.currentTime;

        // Tone 1 (D5 - 587.33 Hz)
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(587.33, now);
        gain1.gain.setValueAtTime(0.2, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.35);

        // Tone 2 (A5 - 880 Hz) - Higher harmonic chime
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(880, now + 0.12);
        gain2.gain.setValueAtTime(0.25, now + 0.12);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.12);
        osc2.stop(now + 0.55);
      }
    } catch (err) {
      console.warn("Could not play notification sound:", err);
    }
  }
}
