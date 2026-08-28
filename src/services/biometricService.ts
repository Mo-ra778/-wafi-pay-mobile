import * as LocalAuthentication from "expo-local-authentication";
import { Platform } from "react-native";
import { storage } from "./storage";

export type BiometricType = "FINGERPRINT" | "FACIAL_RECOGNITION" | "IRIS" | "NONE";

export class BiometricService {
  private static STORAGE_KEY_ENABLED = "wafi_biometrics_enabled";
  private static STORAGE_KEY_SAVED_PHONE = "wafi_biometrics_phone";

  /**
   * Check if device hardware supports biometric authentication
   */
  static async isHardwareSupported(): Promise<boolean> {
    try {
      if (Platform.OS === "web") return false;
      return await LocalAuthentication.hasHardwareAsync();
    } catch {
      return false;
    }
  }

  /**
   * Check if user has enrolled fingerprints or facial recognition in their device OS
   */
  static async isEnrolled(): Promise<boolean> {
    try {
      if (Platform.OS === "web") return false;
      return await LocalAuthentication.isEnrolledAsync();
    } catch {
      return false;
    }
  }

  /**
   * Get primary biometric type supported by device
   */
  static async getBiometricType(): Promise<BiometricType> {
    try {
      if (Platform.OS === "web") return "NONE";
      const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
      if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
        return "FACIAL_RECOGNITION";
      }
      if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
        return "FINGERPRINT";
      }
      if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) {
        return "IRIS";
      }
      return "NONE";
    } catch {
      return "NONE";
    }
  }

  /**
   * Get localized Arabic label for the biometric method
   */
  static async getBiometricLabel(): Promise<string> {
    const type = await this.getBiometricType();
    switch (type) {
      case "FACIAL_RECOGNITION":
        return "بصمة الوجه (Face ID)";
      case "FINGERPRINT":
        return "بصمة الإصبع (Fingerprint)";
      case "IRIS":
        return "بصمة العين (Iris)";
      default:
        return "المصادقة الحيوية (Biometrics)";
    }
  }

  /**
   * Check if user has enabled biometrics inside Wafi Pay app settings
   */
  static async isBiometricLoginEnabled(): Promise<boolean> {
    try {
      const enabled = await storage.getItem(this.STORAGE_KEY_ENABLED);
      return enabled === "true";
    } catch {
      return false;
    }
  }

  /**
   * Set biometric login preference
   */
  static async setBiometricLoginEnabled(enabled: boolean, userPhone?: string): Promise<void> {
    try {
      await storage.setItem(this.STORAGE_KEY_ENABLED, enabled ? "true" : "false");
      if (enabled && userPhone) {
        await storage.setItem(this.STORAGE_KEY_SAVED_PHONE, userPhone);
      } else if (!enabled) {
        await storage.removeItem(this.STORAGE_KEY_SAVED_PHONE);
      }
    } catch (e) {
      console.warn("Failed to save biometric preference", e);
    }
  }

  /**
   * Get stored phone associated with biometrics
   */
  static async getSavedBiometricPhone(): Promise<string | null> {
    try {
      return await storage.getItem(this.STORAGE_KEY_SAVED_PHONE);
    } catch {
      return null;
    }
  }

  /**
   * Prompt user to authenticate via Biometrics
   */
  static async authenticate(promptMessage: string = "تأكيد الهوية للوصول إلى محفظة وافي"): Promise<{
    success: boolean;
    error?: string;
  }> {
    try {
      if (Platform.OS === "web") {
        return { success: false, error: "المصادقة البيومترية غير مدعومة على المتصفح" };
      }

      const hasHardware = await this.isHardwareSupported();
      if (!hasHardware) {
        return { success: false, error: "جهازك لا يدعم مستشعرات المصادقة الحيوية" };
      }

      const enrolled = await this.isEnrolled();
      if (!enrolled) {
        return { success: false, error: "لم يتم تسجيل أي بصمة في إعدادات جهازك بعد" };
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage,
        cancelLabel: "إلغاء",
        fallbackLabel: "استخدام كلمة المرور",
        disableDeviceFallback: false,
      });

      if (result.success) {
        return { success: true };
      } else {
        return {
          success: false,
          error: result.error === "user_cancel" ? "تم إلغاء المصادقة" : "فشلت المصادقة البيومترية",
        };
      }
    } catch (err: any) {
      return { success: false, error: err?.message || "حدث خطأ أثناء المصادقة" };
    }
  }
}
