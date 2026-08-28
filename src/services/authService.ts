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
    otp: string
  ): Promise<{ success: boolean; message: string; user?: UserProfile; token?: string }> {
    const res = await api.post<{
      success: boolean;
      message: string;
      user?: UserProfile;
      token?: string;
    }>("/auth/verify-email-otp", {
      email: email.trim(),
      otp: otp.trim(),
    });

    if (res.data?.token) {
      await storage.setItem("jwt_token", res.data.token);
    }
    if (res.data?.user) {
      await storage.setItem("user_profile", JSON.stringify(res.data.user));
    }

    return res.data;
  }

  /**
   * Resend Email Verification OTP
   */
  static async resendEmailOtp(email: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post<{ success: boolean; message: string }>("/auth/resend-email-otp", {
      email: email.trim(),
    });
    return res.data;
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
