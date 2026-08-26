import { api } from "./api";
import { CashRemittanceItem, Currency, WalletTransaction } from "../data";

export type BalanceResponse = {
  primary_balance: number;
  primary_currency: Currency;
  balances: Record<Currency, number>;
  status: "pending" | "active" | "suspended" | "rejected";
  is_active: boolean;
};

export type ExchangeRateItem = {
  id: string;
  from_currency: string;
  to_currency: string;
  rate: string;
  fee_percent: string;
  is_active: boolean;
};

export type InAppNotification = {
  id: string;
  title: string;
  message: string;
  type: "transaction" | "alert" | "otp" | "message";
  is_read: boolean;
  created_at: string;
};

export class WalletService {
  /**
   * Get User Balances across all currencies
   */
  static async getBalance(): Promise<BalanceResponse> {
    const res = await api.get<BalanceResponse>("/wallet/balance");
    return res.data;
  }

  /**
   * P2P Transfer Money to Another Registered User
   */
  static async transfer(data: {
    receiver_phone: string;
    amount: number;
    currency: Currency;
    description?: string;
  }): Promise<{
    transaction_id: string;
    amount: number;
    fee: number;
    currency: Currency;
    recipient_name: string;
    recipient_phone: string;
    new_balance: number;
    all_balances: Record<Currency, number>;
  }> {
    const res = await api.post("/wallet/transfer", data);
    return res.data;
  }

  /**
   * Preview Cash Remittance Fees
   */
  static async previewRemittance(amount: number, currency: Currency): Promise<{
    amount: number;
    currency: Currency;
    fee: number;
    fee_percent: number;
    total_debit: number;
  }> {
    const res = await api.post("/wallet/remittance/preview", { amount, currency });
    return res.data;
  }

  /**
   * Send Cash Remittance to an Unregistered Recipient
   */
  static async sendRemittance(data: {
    recipient_name: string;
    recipient_phone: string;
    amount: number;
    currency: Currency;
    notes?: string;
  }): Promise<{
    remittance_id: string;
    remittance_code: string;
    pin_code: string;
    amount: number;
    fee: number;
    currency: Currency;
    recipient_name: string;
    recipient_phone: string;
    status: string;
    new_balance: number;
  }> {
    const res = await api.post("/wallet/remittance/send", data);
    return res.data;
  }

  /**
   * Get All Remittances Sent By Current User
   */
  static async getMyRemittances(status?: string): Promise<CashRemittanceItem[]> {
    const endpoint = status ? `/wallet/remittances?status=${status}` : "/wallet/remittances";
    const res = await api.get<{ data: CashRemittanceItem[] }>(endpoint);
    return res.data?.data || [];
  }

  /**
   * Cancel an Unclaimed Remittance
   */
  static async cancelRemittance(id: string): Promise<{
    remittance_id: string;
    status: string;
    refunded_amount: number;
    currency: Currency;
  }> {
    const res = await api.post(`/wallet/remittance/${id}/cancel`);
    return res.data;
  }

  /**
   * Get Available Live Exchange Rates
   */
  static async getExchangeRates(): Promise<ExchangeRateItem[]> {
    const res = await api.get<{ rates: ExchangeRateItem[] }>("/wallet/exchange-rates");
    return res.data?.rates || [];
  }

  /**
   * Preview Currency Exchange Calculation
   */
  static async previewExchange(from: Currency, to: Currency, amount: number): Promise<{
    from_currency: Currency;
    to_currency: Currency;
    sell_amount: number;
    exchange_rate: number;
    gross_converted: number;
    fee: number;
    fee_percent: number;
    net_received: number;
  }> {
    const res = await api.post("/wallet/exchange/preview", {
      from_currency: from,
      to_currency: to,
      amount,
    });
    return res.data;
  }

  /**
   * Execute Currency Exchange (Swap)
   */
  static async exchange(from: Currency, to: Currency, amount: number): Promise<{
    transaction_id: string;
    sold_amount: number;
    sold_currency: Currency;
    received_amount: number;
    received_currency: Currency;
    exchange_rate: number;
    fee: number;
    balances: Record<Currency, number>;
  }> {
    const res = await api.post("/wallet/exchange", {
      from_currency: from,
      to_currency: to,
      amount,
    });
    return res.data;
  }

  /**
   * Get User Transaction History from Ledger
   */
  static async getTransactions(page: number = 1, type?: string, currency?: string): Promise<WalletTransaction[]> {
    let url = `/wallet/transactions?page=${page}`;
    if (type && type !== "all") url += `&type=${type}`;
    if (currency) url += `&currency=${currency}`;

    const res = await api.get<{ data: any[] }>(url);
    const rawList = res.data?.data || [];

    return rawList.map((item) => {
      const isIncome = item.type === "deposit" || item.description?.includes("استلام");
      return {
        id: item.id,
        type: item.type,
        kind: isIncome ? "income" : "expense",
        title: item.type === "transfer" 
          ? (isIncome ? "تحويل مستلم" : "تحويل صادر")
          : item.type === "deposit" ? "إيداع نقدي"
          : item.type === "withdraw" ? "سحب كاش"
          : item.type === "exchange" ? "صرف عملات" : "حركة مالية",
        subtitle: new Date(item.created_at).toLocaleDateString("ar-SA", {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        amount: parseFloat(item.amount),
        currency: item.currency as Currency,
        fee: item.fee ? parseFloat(item.fee) : 0,
        reference: item.id.slice(0, 13).toUpperCase(),
        note: item.description,
        createdAt: item.created_at,
        status: item.status,
      };
    });
  }

  /**
   * Get In-App Notifications
   */
  static async getNotifications(): Promise<InAppNotification[]> {
    const res = await api.get<{ data: InAppNotification[] }>("/notifications");
    return res.data?.data || [];
  }

  /**
   * Mark Specific Notification as Read
   */
  static async markNotificationRead(id: string): Promise<void> {
    await api.post(`/notifications/${id}/read`);
  }

  /**
   * Mark All Notifications as Read
   */
  static async markAllNotificationsRead(): Promise<void> {
    await api.post("/notifications/read-all");
  }
}
