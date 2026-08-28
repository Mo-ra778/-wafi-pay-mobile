import { Currency, TransactionKind, UserProfile, WalletTransaction } from "../data";
import { InAppNotification } from "../services/walletService";

export type Tab = "home" | "activity" | "notifications" | "account";

export type Operation = "transfer" | "remittance" | "deposit" | "withdraw" | "exchange" | null;

export type Receipt = {
  title: string;
  amount: number;
  currency: Currency;
  reference: string;
  senderName?: string;
  senderPhone?: string;
  recipient?: string;
  recipientPhone?: string;
  pinCode?: string;
  rate?: string;
  fee?: number;
  dateTime?: string;
  status?: string;
  note?: string;
} | null;

export type OperationFormState = {
  currency: Currency;
  recipientName: string;
  recipientPhone: string;
  amount: string;
  note: string;
  source: Currency;
  target: Currency;
};

export type ExchangePreview = {
  rate: number;
  fee: number;
  fee_percent: number;
  netReceived: number;
} | null;

export type AlertModalState = {
  visible: boolean;
  type: "error" | "success" | "warning" | "info";
  title: string;
  message: string;
  buttonText?: string;
  onConfirm?: () => void;
};

export * from "../data";
