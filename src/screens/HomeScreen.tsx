import React from "react";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Currency, UserProfile, WalletTransaction } from "../data";
import { Operation } from "../types";
import { COLORS } from "../constants/theme";
import { TopProfileBar } from "../components/common/TopProfileBar";
import { CurrencySwitcher } from "../components/home/CurrencySwitcher";
import { CurrencyCard } from "../components/home/CurrencyCard";
import { QuickActionsBar } from "../components/home/QuickActionsBar";
import { TransactionRow } from "../components/transactions/TransactionRow";

interface HomeScreenProps {
  user: UserProfile;
  balances: Record<Currency, number>;
  visibility: Record<Currency, boolean>;
  activeCard: Currency;
  transactions: WalletTransaction[];
  unreadCount: number;
  refreshing: boolean;
  onRefresh: () => void;
  onProfilePress: () => void;
  onNotificationsPress: () => void;
  onSelectCurrency: (currency: Currency) => void;
  onToggleVisibility: () => void;
  onStartOperation: (op: Operation) => void;
  onSelectTransaction: (tx: WalletTransaction) => void;
  onSeeAllTransactions: () => void;
}

export function HomeScreen({
  user,
  balances,
  visibility,
  activeCard,
  transactions,
  unreadCount,
  refreshing,
  onRefresh,
  onProfilePress,
  onNotificationsPress,
  onSelectCurrency,
  onToggleVisibility,
  onStartOperation,
  onSelectTransaction,
  onSeeAllTransactions,
}: HomeScreenProps) {
  return (
    <ScrollView
      contentContainerStyle={[styles.screenContent, { paddingBottom: 118 }]}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Top Profile Bar */}
      <TopProfileBar
        user={user}
        unreadCount={unreadCount}
        onProfilePress={onProfilePress}
        onNotificationsPress={onNotificationsPress}
      />

      {/* Pending Account Notice Banner */}
      {user.status === "pending" && (
        <View style={styles.pendingBanner}>
          <MaterialCommunityIcons name="clock-alert-outline" size={22} color={COLORS.amber} />
          <View style={{ flex: 1 }}>
            <Text style={styles.pendingTitle}>حسابك قيد مراجعة المشرف (Pending)</Text>
            <Text style={styles.pendingDesc}>
              طلبك مسجل في النظام، وسيتم فتح وتفعيل كافة العمليات المالية فور اعتماد الإدارة.
            </Text>
          </View>
        </View>
      )}

      {/* Currency Switcher Tabs */}
      <CurrencySwitcher
        activeCurrency={activeCard}
        onSelectCurrency={onSelectCurrency}
      />

      {/* Hero Bank Card */}
      <CurrencyCard
        currency={activeCard}
        balance={balances[activeCard]}
        isVisible={visibility[activeCard]}
        user={user}
        onToggleVisibility={onToggleVisibility}
      />

      {/* Quick Action Grid */}
      <QuickActionsBar onStartOperation={onStartOperation} />

      {/* Recent Transactions Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>آخر الحركات المالية</Text>
        <Pressable onPress={onSeeAllTransactions}>
          <Text style={styles.linkText}>كشف الحساب &larr;</Text>
        </Pressable>
      </View>

      {transactions.slice(0, 5).map((tx) => (
        <TransactionRow key={tx.id} item={tx} onPress={() => onSelectTransaction(tx)} />
      ))}

      {transactions.length === 0 && (
        <View style={styles.emptyCard}>
          <MaterialCommunityIcons name="history" size={32} color={COLORS.faint} />
          <Text style={styles.emptyText}>لا توجد حركات مالية مسجلة بعد.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    padding: 16,
  },
  pendingBanner: {
    flexDirection: "row",
    backgroundColor: COLORS.amberSoft,
    borderWidth: 1,
    borderColor: "#FDE68A",
    padding: 12,
    borderRadius: 14,
    gap: 10,
    marginBottom: 14,
  },
  pendingTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#92400E",
    textAlign: "right",
  },
  pendingDesc: {
    fontSize: 11,
    color: "#B45309",
    textAlign: "right",
    marginTop: 2,
    lineHeight: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  linkText: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  emptyCard: {
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  emptyText: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "center",
  },
});
