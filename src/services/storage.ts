import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

// Universal and persistent storage layer across Web, Android, and iOS
class StorageService {
  async getItem(key: string): Promise<string | null> {
    try {
      if (Platform.OS === "web" && typeof window !== "undefined" && window.localStorage) {
        return window.localStorage.getItem(key);
      }
      return await AsyncStorage.getItem(key);
    } catch (e) {
      console.warn(`[StorageService] Error reading key "${key}":`, e);
      return null;
    }
  }

  async setItem(key: string, value: string): Promise<void> {
    try {
      if (Platform.OS === "web" && typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      console.warn(`[StorageService] Error writing key "${key}":`, e);
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      if (Platform.OS === "web" && typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(key);
      }
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.warn(`[StorageService] Error removing key "${key}":`, e);
    }
  }

  async clear(): Promise<void> {
    try {
      if (Platform.OS === "web" && typeof window !== "undefined" && window.localStorage) {
        window.localStorage.clear();
      }
      await AsyncStorage.clear();
    } catch (e) {
      console.warn("[StorageService] Error clearing storage:", e);
    }
  }
}

export const storage = new StorageService();
