import { Platform } from "react-native";

// Universal storage layer for Web and React Native environments
class StorageService {
  private memoryCache: Record<string, string> = {};

  async getItem(key: string): Promise<string | null> {
    try {
      if (Platform.OS === "web" && typeof window !== "undefined" && window.localStorage) {
        return window.localStorage.getItem(key);
      }
      return this.memoryCache[key] || null;
    } catch {
      return this.memoryCache[key] || null;
    }
  }

  async setItem(key: string, value: string): Promise<void> {
    try {
      this.memoryCache[key] = value;
      if (Platform.OS === "web" && typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch (e) {
      console.warn("Storage write error:", e);
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      delete this.memoryCache[key];
      if (Platform.OS === "web" && typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch (e) {
      console.warn("Storage remove error:", e);
    }
  }

  async clear(): Promise<void> {
    try {
      this.memoryCache = {};
      if (Platform.OS === "web" && typeof window !== "undefined" && window.localStorage) {
        window.localStorage.clear();
      }
    } catch (e) {
      console.warn("Storage clear error:", e);
    }
  }
}

export const storage = new StorageService();
