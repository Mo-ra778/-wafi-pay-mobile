import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { storage } from "./storage";
import { api } from "./api";

// Configure how notifications should be handled when the app is in the foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export class NotificationService {
  private static STORAGE_KEY_NOTIF_ENABLED = "wafi_push_notif_enabled";
  private static STORAGE_KEY_PUSH_TOKEN = "wafi_expo_push_token";
  private static CHANNEL_ID = "wafi_transactions_channel";

  /**
   * Initialize notification system: channel setup & foreground handler
   */
  static async init(): Promise<void> {
    if (Platform.OS === "web") return;

    try {
      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync(this.CHANNEL_ID, {
          name: "الإشعارات والتنبيهات المصرفية",
          description: "تنبيهات فورية للحركات المالية وأكواد التحقق OTP لـ Wafi Pay",
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: "#087367",
          sound: "default",
          enableVibrate: true,
          showBadge: true,
        });
      }
    } catch (e) {
      console.warn("Error initializing notification channel:", e);
    }
  }

  /**
   * Check if notifications are enabled in app preferences
   */
  static async areNotificationsEnabled(): Promise<boolean> {
    try {
      const enabled = await storage.getItem(this.STORAGE_KEY_NOTIF_ENABLED);
      // Default to true if not explicitly disabled
      return enabled !== "false";
    } catch {
      return true;
    }
  }

  /**
   * Set user preference for push notifications
   */
  static async setNotificationsEnabled(enabled: boolean): Promise<void> {
    try {
      await storage.setItem(this.STORAGE_KEY_NOTIF_ENABLED, enabled ? "true" : "false");
    } catch (e) {
      console.warn("Failed to set notification preference", e);
    }
  }

  /**
   * Request push notification permissions from device OS
   */
  static async requestPermissions(): Promise<boolean> {
    if (Platform.OS === "web") return false;

    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      const granted = finalStatus === "granted";
      await this.setNotificationsEnabled(granted);
      return granted;
    } catch {
      return false;
    }
  }

  /**
   * Get device Push Token for remote push notifications
   */
  static async registerForPushNotifications(): Promise<string | null> {
    if (Platform.OS === "web") return null;

    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) return null;

      await this.init();

      const tokenData = await Notifications.getExpoPushTokenAsync().catch(() => null);
      if (tokenData?.data) {
        await storage.setItem(this.STORAGE_KEY_PUSH_TOKEN, tokenData.data);
        return tokenData.data;
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Sync Expo Push Token with Backend API so push notifications work when app is closed
   */
  static async syncPushTokenWithBackend(): Promise<void> {
    if (Platform.OS === "web") return;

    try {
      const token = await this.registerForPushNotifications();
      if (token) {
        await api.post("/notifications/register-token", {
          token,
          device_type: Platform.OS,
        }).catch(() => null);
      }
    } catch (err) {
      console.warn("Failed to sync push token with backend", err);
    }
  }

  /**
   * Trigger an immediate High-Priority Local Notification
   */
  static async scheduleLocalNotification(params: {
    title: string;
    body: string;
    data?: Record<string, any>;
    sound?: boolean;
  }): Promise<string | null> {
    if (Platform.OS === "web") return null;

    try {
      const enabled = await this.areNotificationsEnabled();
      if (!enabled) return null;

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: params.title,
          body: params.body,
          data: params.data || {},
          sound: params.sound !== false,
          color: "#087367",
          badge: 1,
        },
        trigger: null, // trigger immediately
      });

      return id;
    } catch (err) {
      console.warn("Failed to trigger local notification", err);
      return null;
    }
  }

  /**
   * Add listener when notification is received while app is active
   */
  static addNotificationReceivedListener(
    listener: (notification: Notifications.Notification) => void
  ): Notifications.Subscription | null {
    if (Platform.OS === "web") return null;
    return Notifications.addNotificationReceivedListener(listener);
  }

  /**
   * Add listener when user interacts/taps on a notification
   */
  static addNotificationResponseReceivedListener(
    listener: (response: Notifications.NotificationResponse) => void
  ): Notifications.Subscription | null {
    if (Platform.OS === "web") return null;
    return Notifications.addNotificationResponseReceivedListener(listener);
  }
}
