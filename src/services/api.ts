import { Platform } from "react-native";
import { storage } from "./storage";

// Your Local Network IP for Phone & Expo Go connectivity
export const SERVER_LAN_IP = "192.168.0.40";

// Determine default Base URL depending on execution platform
export const getApiBaseUrl = (): string => {
  if (Platform.OS === "web") {
    return "http://127.0.0.1:8000/api";
  }
  // On Mobile Device (Android / iOS via Expo Go):
  return `http://${SERVER_LAN_IP}:8000/api`;
};

export type ApiResponse<T = any> = {
  success: boolean;
  message: string;
  data: T;
};

class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = getApiBaseUrl();
  }

  setBaseUrl(url: string) {
    this.baseUrl = url;
  }

  getBaseUrl(): string {
    return this.baseUrl;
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
      throw new Error(error.message || `تعذر الاتصال بالخادم (${this.baseUrl})، يرجى التأكد من اتصال هاتفك بنفس شبكة الـ Wi-Fi.`);
    }
  }

  async post<T = any>(endpoint: string, body: Record<string, any> = {}): Promise<ApiResponse<T>> {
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
      throw new Error(error.message || `فشلت العملية، يرجى التحقق من اتصال هاتفك بالشبكة والمحاولة مجدداً.`);
    }
  }
}

export const api = new ApiClient();
