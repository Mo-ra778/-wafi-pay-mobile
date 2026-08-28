import React from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { TransactionKind, WalletTransaction } from "../data";
import { COLORS } from "../constants/theme";
import { FilterPill } from "../components/common/FilterPill";
import { TransactionRow } from "../components/transactions/TransactionRow";

interface ActivityScreenProps {
  search: string;
  onSearchChange: (text: string) => void;
  filter: "all" | TransactionKind;
  onFilterChange: (filter: "all" | TransactionKind) => void;
  transactions: WalletTransaction[];
  refreshing: boolean;
  onRefresh: () => void;
  onSelectTransaction: (tx: WalletTransaction) => void;
  onLoadMore?: () => void;
  loadingMore?: boolean;
  hasMore?: boolean;
}

export function ActivityScreen({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  transactions,
  refreshing,
  onRefresh,
  onSelectTransaction,
  onLoadMore,
  loadingMore = false,
  hasMore = false,
}: ActivityScreenProps) {
  return (
    <ScrollView
      contentContainerStyle={[styles.screenContent, { paddingBottom: 118 }]}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Text style={styles.pageTitle}>سجل الحركات ودفتر الأستاذ</Text>
      <Text style={styles.pageSubtitle}>كشف حساب تفصيلي بالعمليات والإيداعات والتحويلات</Text>

      {/* Search Input */}
      <View style={styles.searchBox}>
        <MaterialCommunityIcons name="magnify" size={20} color={COLORS.muted} />
        <TextInput
          placeholder="بحث بالبيان أو رقم السند..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={onSearchChange}
          style={styles.searchInput}
        />
        {search.length > 0 && (
          <Pressable onPress={() => onSearchChange("")} hitSlop={8}>
            <MaterialCommunityIcons name="close-circle" size={18} color={COLORS.muted} />
          </Pressable>
        )}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        <FilterPill
          label="كافة العمليات"
          active={filter === "all"}
          onPress={() => onFilterChange("all")}
        />
        <FilterPill
          label="الواردات 🟢"
          active={filter === "income"}
          onPress={() => onFilterChange("income")}
        />
        <FilterPill
          label="المصروفات 🔴"
          active={filter === "expense"}
          onPress={() => onFilterChange("expense")}
        />
      </View>

      {/* Transaction List */}
      {transactions.map((tx) => (
        <TransactionRow key={tx.id} item={tx} onPress={() => onSelectTransaction(tx)} />
      ))}

      {/* Load More Button or Indicator */}
      {hasMore && onLoadMore && (
        <Pressable
          onPress={onLoadMore}
          disabled={loadingMore}
          style={[styles.loadMoreBtn, loadingMore && { opacity: 0.7 }]}
        >
          {loadingMore ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : (
            <>
              <MaterialCommunityIcons name="chevron-down" size={18} color={COLORS.primary} />
              <Text style={styles.loadMoreText}>تحميل المزيد من الحركات</Text>
            </>
          )}
        </Pressable>
      )}

      {transactions.length === 0 && (
        <View style={styles.emptyCard}>
          <MaterialCommunityIcons name="file-search-outline" size={36} color={COLORS.faint} />
          <Text style={styles.emptyText}>لا توجد عمليات مطابقة لبحثك.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    padding: 16,
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "right",
  },
  pageSubtitle: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: "right",
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 13,
    textAlign: "right",
    color: COLORS.ink,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  loadMoreBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: COLORS.primaryLight,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  loadMoreText: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primaryDark,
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
