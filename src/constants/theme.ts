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

// Harmonious Luxury Emerald & Midnight Teal Palette for the 4 Currencies
export const CARD_THEMES: Record<
  Currency,
  { bg: string; accent: string; pattern: string; name: string; flag: string; symbol: string }
> = {
  YER: { bg: "#064D45", accent: "#34D399", pattern: "#0B6E63", name: "الريال اليمني", flag: "🇾🇪", symbol: "ر.ي" },
  SAR: { bg: "#043F38", accent: "#6EE7B7", pattern: "#085C52", name: "الريال السعودي", flag: "🇸🇦", symbol: "ر.س" },
  USD: { bg: "#073B4C", accent: "#38BDF8", pattern: "#0E566E", name: "الدولار الأمريكي", flag: "🇺🇸", symbol: "$" },
  EUR: { bg: "#05343F", accent: "#7DD3FC", pattern: "#0A4E5E", name: "اليورو الأوروبي", flag: "🇪🇺", symbol: "€" },
};
