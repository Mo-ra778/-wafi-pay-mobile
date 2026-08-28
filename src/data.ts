export type Currency = "YER" | "SAR" | "USD" | "EUR";
export type TransactionKind = "income" | "expense";
export type TransactionType =
  | "deposit"
  | "transfer"
  | "exchange"
  | "withdraw"
  | "bill"
  | "remittance";

export type UserProfile = {
  id: string;
  full_name: string;
  phone: string;
  email?: string;
  status: "pending" | "active" | "suspended" | "rejected";
  balance?: number;
  created_at?: string;
};

export type WalletTransaction = {
  id: string;
  type: TransactionType;
  kind: TransactionKind;
  title: string;
  subtitle: string;
  amount: number;
  currency: Currency;
  fee?: number;
  reference: string;
  note?: string;
  createdAt: string;
  exchangeRate?: string;
  status?: string;
};

export type CashRemittanceItem = {
  id: string;
  remittance_code: string;
  pin_code: string;
  sender_name: string;
  sender_phone: string;
  recipient_name: string;
  recipient_phone: string;
  amount: number;
  fee: number;
  currency: Currency;
  status: "pending" | "paid" | "cancelled";
  created_at: string;
};

export const currencyMeta: Record<
  Currency,
  { label: string; symbol: string; color: string; soft: string; code: Currency; flag: string }
> = {
  YER: {
    label: "الريال اليمني",
    symbol: "ر.ي",
    color: "#8D5A2B",
    soft: "#F7EDDF",
    code: "YER",
    flag: "🇾🇪",
  },
  SAR: {
    label: "الريال السعودي",
    symbol: "ر.س",
    color: "#087367",
    soft: "#E2F2EC",
    code: "SAR",
    flag: "🇸🇦",
  },
  USD: {
    label: "الدولار الأمريكي",
    symbol: "$",
    color: "#315F88",
    soft: "#E8F0F8",
    code: "USD",
    flag: "🇺🇸",
  },
  EUR: {
    label: "اليورو الأوروبي",
    symbol: "€",
    color: "#6048A3",
    soft: "#EEEAF9",
    code: "EUR",
    flag: "🇪🇺",
  },
};

export const CURRENCIES: Currency[] = ["YER", "SAR", "USD", "EUR"];

export const initialBalances: Record<Currency, number> = {
  YER: 0,
  SAR: 0,
  USD: 0,
  EUR: 0,
};

export const money = (value: number, currency: Currency = "YER") => {
  const meta = currencyMeta[currency] || currencyMeta.YER;
  const formatted = new Intl.NumberFormat("ar-SA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value || 0);
  return `${formatted} ${meta.symbol}`;
};

export const transactionInfo = (
  type: string,
  kind: TransactionKind = "expense",
) => {
  if (type === "deposit")
    return {
      label: "إيداع نقدي",
      icon: "account-arrow-down-outline" as const,
      color: "#08745C",
      soft: "#E3F3EA",
    };
  if (type === "exchange")
    return {
      label: "صرف عملة",
      icon: "swap-horizontal" as const,
      color: "#3A668F",
      soft: "#E8EEF7",
    };
  if (type === "withdraw")
    return {
      label: "سحب كاش",
      icon: "cash-fast" as const,
      color: "#9B6826",
      soft: "#F8EEE0",
    };
  if (type === "bill")
    return {
      label: "سداد فاتورة",
      icon: "receipt-text-outline" as const,
      color: "#795B42",
      soft: "#F2ECE7",
    };
  if (type === "remittance")
    return {
      label: "حوالة كاش",
      icon: "cash-multiple" as const,
      color: "#D97706",
      soft: "#FEF3C7",
    };
  return {
    label: kind === "income" ? "تحويل وارد" : "تحويل صادر",
    icon: "bank-transfer" as const,
    color: kind === "income" ? "#08745C" : "#A64F3B",
    soft: kind === "income" ? "#E7F2ED" : "#F9EBE7",
  };
};
