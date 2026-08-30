import { api } from "./api";
import { storage } from "./storage";
import { UserProfile } from "../data";

export class AuthService {
  /**
   * User Dual Login with Phone OR Email & Password
   */
  static async login(
    loginIdentifier: string,
    password: string
  ): Promise<{ user: UserProfile; token: string }> {
    const cleanLogin = loginIdentifier.trim();
    const isEmail = cleanLogin.includes("@");

    const payload: Record<string, string> = {
      login: cleanLogin,
      password,
    };

    if (isEmail) {
      payload.email = cleanLogin;
    } else {
      payload.phone = cleanLogin;
    }

    const res = await api.post<{ token: string; user: UserProfile }>("/auth/login", payload);

    if (res.data?.token) {
      await storage.setItem("jwt_token", res.data.token);
      await storage.setItem("user_profile", JSON.stringify(res.data.user));
    }

    return res.data;
  }

  /**
   * Register a new user account (Default status: pending)
   */
  static async register(data: {
    full_name: string;
    phone: string;
    email?: string;
    password: string;
    password_confirmation?: string;
  }): Promise<{ user: UserProfile; requires_email_verification?: boolean; message?: string }> {
    const res = await api.post<{
      user: UserProfile;
      requires_email_verification?: boolean;
      message?: string;
    }>("/auth/register", data);
    return res.data;
  }

  /**
   * Verify Registration Email OTP
   */
  static async verifyEmailOtp(
    email: string,
    otp: string,
    phone?: string
  ): Promise<{ success: boolean; message: string; user?: UserProfile; token?: string }> {
    const cleanEmail = (email || "").trim();
    const cleanOtp = (otp || "").trim();

    const payload: Record<string, string> = {
      email: cleanEmail,
      otp: cleanOtp,
    };

    if (phone && phone.trim()) {
      payload.phone = phone.trim();
    }

    const res = await api.post<{
      user?: UserProfile;
      token?: string;
      [key: string]: any;
    }>("/auth/verify-email-otp", payload);

    const user = res.data?.user;
    const token = res.data?.token;

    if (token) {
      await storage.setItem("jwt_token", token);
    }
    if (user) {
      await storage.setItem("user_profile", JSON.stringify(user));
    }

    return {
      success: res.success ?? true,
      message: res.message || "تم التحقق بنجاح",
      user,
      token,
    };
  }

  /**
   * Resend Email Verification OTP
   */
  static async resendEmailOtp(email: string, phone?: string): Promise<{ success: boolean; message: string }> {
    const payload: Record<string, string> = {
      email: (email || "").trim(),
    };

    if (phone && phone.trim()) {
      payload.phone = phone.trim();
    }

    const res = await api.post<{ success?: boolean; message?: string }>("/auth/resend-email-otp", payload);
    return {
      success: res.success ?? true,
      message: res.message || "تم إعادة إرسال الرمز بنجاح",
    };
  }

  /**
   * Request Password Reset OTP (Forgot Password)
   */
  static async forgotPassword(
    identifier: string
  ): Promise<{
    success: boolean;
    message: string;
    data: { email: string; email_sent: boolean; expires_in_seconds: number };
  }> {
    const cleanInput = identifier.trim();
    const isEmail = cleanInput.includes("@");

    const payload: Record<string, string> = {
      identifier: cleanInput,
    };
    if (isEmail) {
      payload.email = cleanInput;
    } else {
      payload.phone = cleanInput;
    }

    const res = await api.post<{
      email: string;
      email_sent: boolean;
      expires_in_seconds: number;
    }>("/auth/forgot-password", payload);

    return {
      success: res.success ?? true,
      message: res.message || "تم إرسال رمز استعادة كلمة المرور بنجاح.",
      data: res.data,
    };
  }

  /**
   * Verify Password Reset OTP (Verify step before password entry)
   */
  static async verifyResetOtp(
    identifier: string,
    otp: string
  ): Promise<{
    success: boolean;
    message: string;
    data?: { verified: boolean; email?: string; phone?: string };
  }> {
    const cleanInput = identifier.trim();
    const isEmail = cleanInput.includes("@");

    const payload: Record<string, string> = {
      otp: otp.trim(),
      identifier: cleanInput,
    };
    if (isEmail) {
      payload.email = cleanInput;
    } else {
      payload.phone = cleanInput;
    }

    const res = await api.post<{
      verified: boolean;
      email?: string;
      phone?: string;
    }>("/auth/verify-reset-otp", payload);

    return {
      success: res.success ?? true,
      message: res.message || "تم التحقق من الرمز بنجاح!",
      data: res.data,
    };
  }

  /**
   * Confirm OTP and Reset Password
   */
  static async resetPassword(data: {
    identifier: string;
    otp: string;
    password: string;
  }): Promise<{
    success: boolean;
    message: string;
    data?: { user_id: string; email: string };
  }> {
    const cleanInput = data.identifier.trim();
    const isEmail = cleanInput.includes("@");

    const payload: Record<string, string> = {
      otp: data.otp.trim(),
      password: data.password,
      identifier: cleanInput,
    };
    if (isEmail) {
      payload.email = cleanInput;
    } else {
      payload.phone = cleanInput;
    }

    const res = await api.post<{
      user_id: string;
      email: string;
    }>("/auth/reset-password", payload);

    return {
      success: res.success ?? true,
      message: res.message || "تم إعادة تعيين كلمة المرور بنجاح!",
      data: res.data,
    };
  }

  /**
   * Get Current Authenticated User Profile
   */
  static async getProfile(): Promise<UserProfile> {
    const res = await api.get<{ user: UserProfile }>("/auth/profile");
    if (res.data?.user) {
      await storage.setItem("user_profile", JSON.stringify(res.data.user));
    }
    return res.data.user;
  }

  /**
   * Check if user is logged in
   */
  static async isAuthenticated(): Promise<boolean> {
    const token = await storage.getItem("jwt_token");
    return !!token;
  }

  /**
   * Get Cached User Profile from storage
   */
  static async getCachedUser(): Promise<UserProfile | null> {
    const cached = await storage.getItem("user_profile");
    return cached ? JSON.parse(cached) : null;
  }

  /**
   * Logout user and clear stored token
   */
  static async logout(): Promise<void> {
    try {
      await api.post("/auth/logout");
    } catch {
      // Ignore network errors on logout
    } finally {
      await storage.removeItem("jwt_token");
      await storage.removeItem("user_profile");
    }
  }
}
