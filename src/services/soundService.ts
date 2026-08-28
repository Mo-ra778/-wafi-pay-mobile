import { Platform } from "react-native";
import * as Haptics from "expo-haptics";
import { Audio } from "expo-av";

/**
 * Universal High-Fidelity Audio & Sound Service
 * Uses bundled PCM WAV audio assets on Mobile & Synthesizer on Web.
 */
export class SoundService {
  private static isAudioInitialized = false;

  private static async initAudio() {
    if (this.isAudioInitialized || Platform.OS === "web") return;
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });
      this.isAudioInitialized = true;
    } catch {
      // Fallback
    }
  }

  /**
   * Helper for Web Audio API synthesis
   */
  private static playWebSynthesizedTones(
    frequencies: { freq: number; start: number; duration: number; gain?: number }[]
  ) {
    if (typeof window !== "undefined" && (window.AudioContext || (window as any).webkitAudioContext)) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        frequencies.forEach((note) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(note.freq, now + note.start);

          const peakGain = note.gain || 0.3;
          gain.gain.setValueAtTime(0.001, now + note.start);
          gain.gain.exponentialRampToValueAtTime(peakGain, now + note.start + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.duration);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + note.start);
          osc.stop(now + note.start + note.duration);
        });
      } catch (err) {
        console.warn("[SoundService] Web tone error:", err);
      }
    }
  }

  /**
   * 1. Notification Chime: Bright, crisp bell chime for incoming notifications & OTPs
   * File: assets/sounds/notification.wav
   */
  static async playNotificationSound() {
    try {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        await this.initAudio();
        const { sound } = await Audio.Sound.createAsync(
          require("../../assets/sounds/notification.wav")
        );
        await sound.playAsync();
      } else {
        this.playWebSynthesizedTones([
          { freq: 587.33, start: 0, duration: 0.35, gain: 0.35 },
          { freq: 880.0, start: 0.12, duration: 0.55, gain: 0.4 },
        ]);
      }
    } catch (err) {
      console.warn("[SoundService] Notification sound playback:", err);
    }
  }

  /**
   * 2. Transaction Success Chime: Luxury FinTech Cash / Payment Confirmation Chord
   * File: assets/sounds/success.wav
   */
  static async playTransactionSuccessSound() {
    try {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        await this.initAudio();
        const { sound } = await Audio.Sound.createAsync(
          require("../../assets/sounds/success.wav")
        );
        await sound.playAsync();
      } else {
        this.playWebSynthesizedTones([
          { freq: 523.25, start: 0, duration: 0.25, gain: 0.28 },
          { freq: 659.25, start: 0.08, duration: 0.28, gain: 0.32 },
          { freq: 783.99, start: 0.16, duration: 0.35, gain: 0.36 },
          { freq: 1046.5, start: 0.24, duration: 0.65, gain: 0.42 },
        ]);
      }
    } catch (err) {
      console.warn("[SoundService] Success sound playback:", err);
    }
  }

  static playSuccess() {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }

  static playError() {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  }
}
