import { Currency } from "../data";

// Modern FinTech Color Tokens
export const COLORS = {
  bg: "#F8FAFC",
  card: "#FFFFFF",
  ink: "#0F172A",
  inkSoft: "#334155",
  muted: "#64748B",
  faint: "#94A3B8",
  border: "#E2E8F0",
  primary: "#0D9488",
  primaryLight: "#CCFBF1",
  primaryDark: "#0F766E",
  accent: "#10B981",
  accentSoft: "#ECFDF5",
  amber: "#D97706",
  amberSoft: "#FEF3C7",
  rose: "#E11D48",
  roseSoft: "#FFE4E6",
  blue: "#2563EB",
  blueSoft: "#EFF6FF",
  gold: "#F59E0B",
};

// Gradient & Tone maps for the 4 Currencies
export const CARD_THEMES: Record<
  Currency,
  { bg: string; accent: string; pattern: string; name: string; flag: string }
> = {
  YER: { bg: "#78350F", accent: "#FDE68A", pattern: "#92400E", name: "الريال اليمني", flag: "🇾🇪" },
  SAR: { bg: "#064E3B", accent: "#A7F3D0", pattern: "#047857", name: "الريال السعودي", flag: "🇸🇦" },
  USD: { bg: "#1E3A8A", accent: "#BFDBFE", pattern: "#1D4ED8", name: "الدولار الأمريكي", flag: "🇺🇸" },
  EUR: { bg: "#4C1D95", accent: "#DDD6FE", pattern: "#6D28D9", name: "اليورو الأوروبي", flag: "🇪🇺" },
};
