import { Platform } from "react-native";
import { storage } from "./storage";

// Default Local Network IP for Phone & Expo Go connectivity
export const DEFAULT_LAN_IP = "192.168.0.40";

// Pre-configured Server Endpoints for Quick Switching
export const LOCAL_API_URL = `http://${DEFAULT_LAN_IP}:8000/api`;
export const CLOUD_API_URL = "https://ewallet-core-platform.vercel.app/api";

// Set to true when building standalone production APK/IPA
export const IS_PRODUCTION = false;

// Determine default Base URL depending on environment and execution platform
export const getApiBaseUrl = (): string => {
  if (IS_PRODUCTION) {
    return CLOUD_API_URL;
  }
  if (Platform.OS === "web") {
    return "http://127.0.0.1:8000/api";
  }
  // On Mobile Device (Android / iOS via Expo Go):
  return CLOUD_API_URL;
};

export type ApiResponse<T = any> = {
  success: boolean;
  message: string;
  data: T;
};

class ApiClient {
  private baseUrl: string = getApiBaseUrl();
  private isLoaded: boolean = false;

  constructor() {
    this.loadSavedUrl();
  }

  async loadSavedUrl(): Promise<string> {
    try {
      const saved = await storage.getItem("api_custom_base_url");
      if (saved && saved.trim()) {
        this.baseUrl = saved.trim().replace(/\/+$/, "");
      }
      this.isLoaded = true;
      return this.baseUrl;
    } catch {
      this.isLoaded = true;
      return this.baseUrl;
    }
  }

  async setBaseUrl(url: string): Promise<string> {
    let cleanUrl = url.trim().replace(/\/+$/, "");
    if (!cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
      cleanUrl = `http://${cleanUrl}`;
    }
    if (!cleanUrl.endsWith("/api")) {
      cleanUrl = `${cleanUrl}/api`;
    }
    this.baseUrl = cleanUrl;
    await storage.setItem("api_custom_base_url", cleanUrl);
    return cleanUrl;
  }

  async resetDefaultBaseUrl(): Promise<string> {
    const defaultUrl = getApiBaseUrl();
    this.baseUrl = defaultUrl;
    await storage.removeItem("api_custom_base_url");
    return defaultUrl;
  }

  getBaseUrl(): string {
    return this.baseUrl;
  }

  isOnline(): boolean {
    return this.baseUrl.startsWith("https://ewallet-core-platform.vercel.app");
  }

  async setOnlineMode(): Promise<string> {
    return this.setBaseUrl(CLOUD_API_URL);
  }

  async setOfflineMode(): Promise<string> {
    return this.setBaseUrl(LOCAL_API_URL);
  }

  async testConnection(targetUrl?: string): Promise<{ ok: boolean; status?: number; message: string }> {
    let base = (targetUrl || this.baseUrl).trim().replace(/\/+$/, "");
    if (!base.startsWith("http://") && !base.startsWith("https://")) {
      base = `http://${base}`;
    }
    if (!base.endsWith("/api")) {
      base = `${base}/api`;
    }

    const testUrl = `${base}/auth/profile`;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const response = await fetch(testUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Any HTTP response (including 401 Unauthorized or 200 OK) indicates the server is active!
      if (response.status === 401 || response.status === 200 || response.ok) {
        return { ok: true, status: response.status, message: "تم الاتصال بالخادم بنجاح!" };
      }
      return { ok: true, status: response.status, message: `استجاب السيرفر بكود (${response.status})` };
    } catch (err: any) {
      if (err.name === "AbortError") {
        return { ok: false, message: "انتهت مهلة الاتصال (Timeout) بعد 6 ثوانٍ." };
      }
      return { ok: false, message: err.message || "تعذر الوصول للسيرفر، تأكد من الـ IP والمنفذ." };
    }
  }

  private async getHeaders(customHeaders: Record<string, string> = {}): Promise<Record<string, string>> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...customHeaders,
    };

    const token = await storage.getItem("jwt_token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    return headers;
  }

  private parseErrorMessage(json: any, status: number): string {
    if (json?.message) {
      return json.message;
    }
    if (json?.errors) {
      const firstKey = Object.keys(json.errors)[0];
      if (firstKey && Array.isArray(json.errors[firstKey]) && json.errors[firstKey][0]) {
        return json.errors[firstKey][0];
      }
    }
    if (json?.data && typeof json.data === "object") {
      const firstKey = Object.keys(json.data)[0];
      if (firstKey && Array.isArray(json.data[firstKey]) && json.data[firstKey][0]) {
        return json.data[firstKey][0];
      }
    }
    if (status === 401) return "انتهت الجلسة أو بيانات الدخول غير صحيحة.";
    if (status === 403) return "الحساب غير مفعل أو غير مصرح له بتنفيذ هذه العملية.";
    if (status === 404) return "المسار أو العنصر المطلوب غير موجود.";
    if (status === 422) return "يرجى التحقق من صحة البيانات المدخلة.";
    if (status >= 500) return "حدث خطأ في الخادم، يرجى المحاولة لاحقاً.";
    return `خطأ غير متوقع (${status})`;
  }

  async get<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    if (!this.isLoaded) await this.loadSavedUrl();
    const url = `${this.baseUrl}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
    const headers = await this.getHeaders();

    try {
      const response = await fetch(url, {
        method: "GET",
        headers,
      });

      const json = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(this.parseErrorMessage(json, response.status));
      }
      return json;
    } catch (error: any) {
      throw new Error(error.message || `تعذر الاتصال بالخادم (${this.baseUrl}).`);
    }
  }

  async post<T = any>(endpoint: string, body: Record<string, any> = {}): Promise<ApiResponse<T>> {
    if (!this.isLoaded) await this.loadSavedUrl();
    const url = `${this.baseUrl}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
    const headers = await this.getHeaders();

    try {
      const response = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      });

      const json = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(this.parseErrorMessage(json, response.status));
      }
      return json;
    } catch (error: any) {
      throw new Error(error.message || `فشلت العملية، يرجى التحقق من الاتصال بالشبكة والمحاولة مجدداً.`);
    }
  }
}

export const api = new ApiClient();
