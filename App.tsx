import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  AppState,
  AppStateStatus,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Haptics from "expo-haptics";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

// Constants & Types
import { COLORS } from "./src/constants/theme";
import {
  AlertModalState,
  Currency,
  ExchangePreview,
  initialBalances,
  Operation,
  OperationFormState,
  Receipt,
  Tab,
  TransactionKind,
  UserProfile,
  WalletTransaction,
  currencyMeta,
  money,
} from "./src/types";

// Services
import { AuthService } from "./src/services/authService";
import { InAppNotification, WalletService } from "./src/services/walletService";
import { SoundService } from "./src/services/soundService";
import { NotificationService } from "./src/services/notificationService";

// Screens
import AuthScreen from "./src/screens/AuthScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { ActivityScreen } from "./src/screens/ActivityScreen";
import { NotificationsScreen } from "./src/screens/NotificationsScreen";
import { AccountScreen } from "./src/screens/AccountScreen";

import { SplashScreen } from "./src/components/common/SplashScreen";
import { AlertModal } from "./src/components/common/AlertModal";
import { BottomNavBar } from "./src/components/common/BottomNavBar";
import { TopNotificationBanner } from "./src/components/common/TopNotificationBanner";
import { LoadingOverlay } from "./src/components/common/LoadingOverlay";
import { AppLockOverlay } from "./src/components/common/AppLockOverlay";
import { OperationsModal } from "./src/components/modals/OperationsModal";
import { ReceiptModal } from "./src/components/modals/ReceiptModal";
import { TransactionDetailsModal } from "./src/components/transactions/TransactionDetailsModal";
import { OtpWithdrawalModal } from "./src/components/modals/OtpWithdrawalModal";

const initialForm: OperationFormState = {
  currency: "YER",
  recipientName: "",
  recipientPhone: "",
  amount: "",
  note: "",
  source: "YER",
  target: "SAR",
};

export default function App() {
  return (
    <SafeAreaProvider>
      <WalletApp />
    </SafeAreaProvider>
  );
}

function WalletApp() {
  const insets = useSafeAreaInsets();

  // Authentication State
  const [authLoading, setAuthLoading] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLocked, setIsLocked] = useState(false);

  // Universal Alert Modal State
  const [alertState, setAlertState] = useState<AlertModalState>({
    visible: false,
    type: "info",
    title: "",
    message: "",
  });

  const showAlert = (
    type: "error" | "success" | "warning" | "info",
    title: string,
    message: string,
    buttonText?: string,
    onConfirm?: () => void
  ) => {
    setAlertState({
      visible: true,
      type,
      title,
      message,
      buttonText,
      onConfirm,
    });
  };

  // Wallet App Navigation & Data State
  const [tab, setTab] = useState<Tab>("home");
  const [refreshing, setRefreshing] = useState(false);
  const [balances, setBalances] = useState<Record<Currency, number>>(initialBalances);
  const [visibility, setVisibility] = useState<Record<Currency, boolean>>({
    YER: true,
    SAR: true,
    USD: true,
    EUR: true,
  });
  const [activeCard, setActiveCard] = useState<Currency>("YER");
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [txPage, setTxPage] = useState(1);
  const [hasMoreTx, setHasMoreTx] = useState(true);
  const [loadingMoreTx, setLoadingMoreTx] = useState(false);

  const [notifications, setNotifications] = useState<InAppNotification[]>([]);
  const [bannerNotif, setBannerNotif] = useState<InAppNotification | null>(null);
  const [activeOtpNotif, setActiveOtpNotif] = useState<InAppNotification | null>(null);
  const prevNotifIdsRef = React.useRef<Set<string>>(new Set());

  const [operation, setOperation] = useState<Operation>(null);
  const [form, setForm] = useState<OperationFormState>(initialForm);
  const [executing, setExecuting] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<WalletTransaction | null>(null);
  const [receipt, setReceipt] = useState<Receipt>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | TransactionKind>("all");

  // Exchange live calculation state
  const [, setExchangeRates] = useState<any[]>([]);
  const [exchangePreview, setExchangePreview] = useState<ExchangePreview>(null);

  // Haptic feedback helper
  const haptic = (type: "light" | "success" | "error" = "light") => {
    if (Platform.OS !== "web") {
      if (type === "success") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      else if (type === "error") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  // Initial Check Authentication & Notification Setup
  useEffect(() => {
    checkAuth();
    NotificationService.init();

    const responseListener = NotificationService.addNotificationResponseReceivedListener(
      (response) => {
        const data = response?.notification?.request?.content?.data;
        if (data?.type === "otp") {
          // If OTP, stay on or open OTP context if needed
        }
        setTab("notifications");
      }
    );

    return () => {
      responseListener?.remove();
    };
  }, []);

  const checkAuth = async () => {
    const startTime = Date.now();
    try {
      setAuthLoading(true);
      const isAuthed = await AuthService.isAuthenticated();
      if (isAuthed) {
        const profile = await AuthService.getProfile();
        setUser(profile);
        setIsLocked(true); // Security lock on app start!
        await loadWalletData();
        NotificationService.syncPushTokenWithBackend();
      }
    } catch {
      await AuthService.logout();
      setUser(null);
    } finally {
      const elapsed = Date.now() - startTime;
      if (elapsed < 1600) {
        await new Promise((r) => setTimeout(r, 1600 - elapsed));
      }
      setAuthLoading(false);
    }
  };

  // Load live wallet data from Laravel APIs
  const loadWalletData = async (silent = false) => {
    try {
      const [balanceRes, txList, notifList, ratesList] = await Promise.all([
        WalletService.getBalance().catch(() => null),
        WalletService.getTransactions(1).catch(() => []),
        WalletService.getNotifications().catch(() => []),
        WalletService.getExchangeRates().catch(() => []),
      ]);

      if (balanceRes) {
        setBalances(balanceRes.balances);
        if (user) {
          setUser((prev) => (prev ? { ...prev, status: balanceRes.status } : prev));
        }
      }
      setTransactions(txList);
      setTxPage(1);
      setHasMoreTx(txList.length >= 10);

      // Check for incoming new unread notifications to trigger audio chime + top banner + system push notification
      if (notifList && notifList.length > 0) {
        if (prevNotifIdsRef.current.size > 0) {
          const incomingNew = notifList.find(
            (n) => !n.is_read && !prevNotifIdsRef.current.has(n.id)
          );
          if (incomingNew) {
            SoundService.playNotificationSound();
            setBannerNotif(incomingNew);

            // Schedule immediate native system notification
            NotificationService.scheduleLocalNotification({
              title: incomingNew.title,
              body: incomingNew.message,
              data: { id: incomingNew.id, type: incomingNew.type },
            });

            // If it's an OTP withdrawal notification, automatically show the interactive OTP modal
            if (incomingNew.type === "otp" || incomingNew.title.includes("OTP")) {
              setActiveOtpNotif(incomingNew);
            }
          }
        }
        prevNotifIdsRef.current = new Set(notifList.map((n) => n.id));
      }

      setNotifications(notifList);
      setExchangeRates(ratesList);
    } catch (e) {
      if (!silent) console.warn("Error loading wallet data:", e);
    }
  };

  // Load More Transactions (Pagination)
  const handleLoadMoreTransactions = async () => {
    if (loadingMoreTx || !hasMoreTx) return;
    try {
      setLoadingMoreTx(true);
      const nextPage = txPage + 1;
      const more = await WalletService.getTransactions(nextPage);
      if (more && more.length > 0) {
        setTransactions((prev) => [...prev, ...more]);
        setTxPage(nextPage);
        if (more.length < 10) {
          setHasMoreTx(false);
        }
      } else {
        setHasMoreTx(false);
      }
    } catch {
      setHasMoreTx(false);
    } finally {
      setLoadingMoreTx(false);
    }
  };

  // Smart Auto-Polling with AppState listener (Paused when app is backgrounded & Re-locks on resume)
  const appStateRef = React.useRef(AppState.currentState);
  useEffect(() => {
    if (!user) return;
    let timer: any = null;

    const startPolling = () => {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        loadWalletData(true);
      }, 7000);
    };

    const stopPolling = () => {
      if (timer) clearInterval(timer);
      timer = null;
    };

    startPolling();

    const subscription = AppState.addEventListener("change", (nextAppState: AppStateStatus) => {
      if (appStateRef.current.match(/inactive|background/) && nextAppState === "active") {
        loadWalletData(true);
        startPolling();
        // Re-lock wallet when app is resumed from background
        setIsLocked(true);
      } else if (nextAppState.match(/inactive|background/)) {
        stopPolling();
      }
      appStateRef.current = nextAppState;
    });

    return () => {
      stopPolling();
      subscription.remove();
    };
  }, [user]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWalletData();
    setRefreshing(false);
  };

  // Handle Login Success
  const handleAuthSuccess = async (authUser: UserProfile) => {
    setUser(authUser);
    setIsLocked(false);
    await loadWalletData();
    NotificationService.syncPushTokenWithBackend();
  };

  // Handle Logout
  const handleLogout = async () => {
    showAlert(
      "warning",
      "تسجيل الخروج",
      "هل أنت متأكد من رغبتك في تسجيل الخروج من المحفظة؟",
      "تأكيد الخروج",
      async () => {
        await AuthService.logout();
        setUser(null);
        setTab("home");
        haptic("light");
      }
    );
  };

  // Start Financial Operation
  const startOperation = (next: Operation) => {
    if (user?.status !== "active") {
      haptic("error");
      showAlert(
        "warning",
        "الحساب قيد المراجعة (Pending)",
        "حسابك حالياً بانتظار موافقة الإدارة. سيتم تفعيل كافة العمليات المالية فور اعتماد المشرف لطلبك."
      );
      return;
    }
    haptic();
    setForm({
      ...initialForm,
      currency: activeCard,
      source: activeCard,
      target: activeCard === "YER" ? "SAR" : "YER",
    });
    setOperation(next);
  };

  const closeOperation = () => {
    setOperation(null);
    setExecuting(false);
  };

  const updateForm = (key: keyof OperationFormState, value: string | Currency) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  // Calculate live exchange preview when amount/source/target change
  useEffect(() => {
    if (operation === "exchange" && form.amount && Number(form.amount) > 0) {
      const amount = Number(form.amount);
      WalletService.previewExchange(form.source, form.target, amount)
        .then((res) => {
          setExchangePreview({
            rate: res.exchange_rate,
            fee: res.fee,
            fee_percent: res.fee_percent,
            netReceived: res.net_received,
          });
        })
        .catch(() => setExchangePreview(null));
    } else {
      setExchangePreview(null);
    }
  }, [form.amount, form.source, form.target, operation]);

  // Execute Live Financial Operation
  const executeOperation = async () => {
    const amount = Number(form.amount);
    if (!amount || amount <= 0) {
      haptic("error");
      showAlert("warning", "مبلغ غير صحيح", "يرجى إدخال مبلغ مالي صحيح أكبر من الصفر.");
      return;
    }

    try {
      setExecuting(true);

      // 1. P2P Transfer
      if (operation === "transfer") {
        if (!form.recipientPhone.trim()) {
          haptic("error");
          showAlert("warning", "بيانات ناقصة", "يرجى إدخال رقم هاتف المشترك المستلم.");
          setExecuting(false);
          return;
        }

        const res = await WalletService.transfer({
          receiver_phone: form.recipientPhone.trim(),
          amount,
          currency: form.currency,
          description: form.note || "تحويل محفظة",
        });

        haptic("success");
        SoundService.playTransactionSuccessSound();
        setReceipt({
          title: "تم التحويل بنجاح",
          amount,
          currency: form.currency,
          fee: res.fee,
          reference: res.transaction_id.slice(0, 13).toUpperCase(),
          senderName: user?.full_name,
          senderPhone: user?.phone,
          recipient: res.recipient_name,
          recipientPhone: res.recipient_phone,
          dateTime: new Date().toLocaleString("ar-SA"),
          status: "مكتملة ومودعة في الحساب",
        });
      }

      // 2. Cash Remittance (To Non-subscriber)
      else if (operation === "remittance") {
        if (!form.recipientName.trim() || !form.recipientPhone.trim()) {
          haptic("error");
          showAlert("warning", "بيانات ناقصة", "يرجى إدخال الاسم الرباعي ورقم الهاتف للمستلم.");
          setExecuting(false);
          return;
        }

        const res = await WalletService.sendRemittance({
          recipient_name: form.recipientName.trim(),
          recipient_phone: form.recipientPhone.trim(),
          amount,
          currency: form.currency,
          notes: form.note || "حوالة نقدية كاش",
        });

        haptic("success");
        SoundService.playTransactionSuccessSound();
        setReceipt({
          title: "تم إصدار الحوالة النقدية بنجاح",
          amount,
          currency: form.currency,
          fee: res.fee,
          reference: res.remittance_code,
          pinCode: res.pin_code,
          senderName: user?.full_name,
          senderPhone: user?.phone,
          recipient: res.recipient_name,
          recipientPhone: res.recipient_phone,
          dateTime: new Date().toLocaleString("ar-SA"),
          status: "جاهزة للصرف والمطالبة لدى الوكلاء",
        });
      }

      // 3. Currency Exchange
      else if (operation === "exchange") {
        if (form.source === form.target) {
          haptic("error");
          showAlert("warning", "عملات متطابقة", "يرجى اختيار عملتين مختلفتين للصرف.");
          setExecuting(false);
          return;
        }

        const res = await WalletService.exchange(form.source, form.target, amount);

        haptic("success");
        SoundService.playTransactionSuccessSound();
        const newTargetBalance = (balances[form.target] || 0) + res.received_amount;
        setReceipt({
          title: "تمت عملية المصارفة بنجاح",
          amount: res.received_amount,
          currency: res.received_currency,
          fee: res.fee || 0,
          reference: res.transaction_id ? res.transaction_id.slice(0, 13).toUpperCase() : "EXC-OK",
          rate: `1 ${currencyMeta[form.source].symbol} = ${res.exchange_rate} ${currencyMeta[form.target].symbol}`,
          dateTime: new Date().toLocaleString("ar-SA"),
          status: "مكتملة ومودعة في رصيدك",
          note: `تم خصم ${money(amount, form.source)}، وأُضيف لحسابك ${money(res.received_amount, form.target)}. رصيدك الحالي في (${currencyMeta[form.target].label}): ${money(newTargetBalance, form.target)}.`,
        });
      }

      await loadWalletData();
      closeOperation();
    } catch (err: any) {
      haptic("error");
      showAlert(
        "error",
        "فشل العملية المصرفية",
        err.message || "تعذر إتمام العملية المالية، يرجى المحاولة لاحقاً."
      );
    } finally {
      setExecuting(false);
    }
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const visibleTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const typeMatch = filter === "all" || item.kind === filter;
      const searchMatch = `${item.title} ${item.reference} ${item.note || ""}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      return typeMatch && searchMatch;
    });
  }, [filter, search, transactions]);

  // Animated Splash Screen
  if (authLoading) {
    return <SplashScreen />;
  }

  // Auth Screens
  if (!user) {
    return <AuthScreen onSuccess={handleAuthSuccess} />;
  }

  const topInset = Math.max(
    insets.top,
    Platform.OS === "android" ? (StatusBar.currentHeight || 28) : 16
  );

  return (
    <View style={[styles.appContainer, { paddingTop: topInset }]}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} translucent />

      {/* Top Push-Style Notification Banner with Audio Chime */}
      <TopNotificationBanner
        notification={bannerNotif}
        topInset={topInset}
        onPress={(notif) => {
          if (notif.type === "otp" || notif.title.includes("OTP")) {
            setActiveOtpNotif(notif);
          } else {
            setTab("notifications");
          }
          WalletService.markNotificationRead(notif.id);
        }}
        onDismiss={() => setBannerNotif(null)}
      />

      {/* Main Tab Screen Render */}
      <View style={{ flex: 1 }}>
        {tab === "home" && (
          <HomeScreen
            user={user}
            balances={balances}
            visibility={visibility}
            activeCard={activeCard}
            transactions={transactions}
            unreadCount={unreadCount}
            refreshing={refreshing}
            onRefresh={onRefresh}
            onProfilePress={() => setTab("account")}
            onNotificationsPress={() => setTab("notifications")}
            onSelectCurrency={(c) => {
              haptic("light");
              setActiveCard(c);
            }}
            onToggleVisibility={(targetCurr) => {
              const c = targetCurr || activeCard;
              haptic();
              setVisibility((curr) => ({ ...curr, [c]: !curr[c] }));
            }}
            onStartOperation={startOperation}
            onSelectTransaction={(tx) => setSelectedTransaction(tx)}
            onSeeAllTransactions={() => setTab("activity")}
          />
        )}

        {tab === "activity" && (
          <ActivityScreen
            search={search}
            onSearchChange={setSearch}
            filter={filter}
            onFilterChange={setFilter}
            transactions={visibleTransactions}
            refreshing={refreshing}
            onRefresh={onRefresh}
            onSelectTransaction={(tx) => setSelectedTransaction(tx)}
            onLoadMore={handleLoadMoreTransactions}
            loadingMore={loadingMoreTx}
            hasMore={hasMoreTx}
          />
        )}

        {tab === "notifications" && (
          <NotificationsScreen
            notifications={notifications}
            refreshing={refreshing}
            onRefresh={onRefresh}
            onMarkAllRead={async () => {
              await WalletService.markAllNotificationsRead();
              await loadWalletData();
            }}
            onNotificationPress={async (id) => {
              const target = notifications.find((n) => n.id === id);
              if (target && (target.type === "otp" || target.title.includes("OTP"))) {
                setActiveOtpNotif(target);
              }
              await WalletService.markNotificationRead(id);
              await loadWalletData();
            }}
          />
        )}

        {tab === "account" && (
          <AccountScreen
            user={user}
            onLogout={handleLogout}
            onRefreshData={() => loadWalletData()}
          />
        )}
      </View>

      {/* Bottom Navigation Bar */}
      <BottomNavBar
        currentTab={tab}
        onTabChange={(nextTab) => setTab(nextTab)}
        unreadNotifications={unreadCount}
        bottomInset={insets.bottom}
      />

      {/* 1. Financial Operations Modal */}
      <OperationsModal
        operation={operation}
        form={form}
        executing={executing}
        exchangePreview={exchangePreview}
        onClose={closeOperation}
        onUpdateForm={updateForm}
        onExecute={executeOperation}
      />

      {/* 2. Transaction Details Modal */}
      <TransactionDetailsModal
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />

      {/* 3. Digital Success Receipt Modal */}
      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />

      {/* 4. Interactive Live OTP Withdrawal Modal with 5-min Countdown */}
      <OtpWithdrawalModal
        visible={!!activeOtpNotif}
        notification={activeOtpNotif}
        onClose={() => setActiveOtpNotif(null)}
      />

      {/* 5. Universal Cross-Platform Alert Modal */}
      <AlertModal
        state={alertState}
        onClose={() => setAlertState((prev) => ({ ...prev, visible: false }))}
      />

      {/* 6. Animated Wafi Processing / Loading Overlay */}
      <LoadingOverlay
        visible={executing}
        title={
          operation === "transfer"
            ? "جاري معالجة التحويل المالي بأمان..."
            : operation === "remittance"
            ? "جاري إصدار الحوالة النقدية..."
            : operation === "exchange"
            ? "جاري مصارفة وتبديل العملة..."
            : operation === "withdraw"
            ? "جاري التحقق وإرسال رمز الـ OTP..."
            : "جاري المعالجة المصرفية..."
        }
        message="يرجى الانتظار، جاري تشفير وتأكيد العملية في منظومة وافي..."
      />

      {/* 7. Security App Lock Screen on Startup & Resume */}
      {user && (
        <AppLockOverlay
          visible={isLocked}
          user={user}
          onUnlock={() => setIsLocked(false)}
          onLogout={async () => {
            setIsLocked(false);
            await AuthService.logout();
            setUser(null);
            setTab("home");
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.bg,
    padding: 24,
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.ink,
    marginTop: 16,
  },
  loadingSubtitle: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: "center",
    marginTop: 6,
  },
  brandIconLarge: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
});
