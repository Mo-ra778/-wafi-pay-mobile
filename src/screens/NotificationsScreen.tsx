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
import { InAppNotification } from "../services/walletService";
import { COLORS } from "../constants/theme";
import { NotificationCard } from "../components/notifications/NotificationCard";

interface NotificationsScreenProps {
  notifications: InAppNotification[];
  refreshing: boolean;
  onRefresh: () => void;
  onMarkAllRead: () => void;
  onNotificationPress: (id: string) => void;
}

export function NotificationsScreen({
  notifications,
  refreshing,
  onRefresh,
  onMarkAllRead,
  onNotificationPress,
}: NotificationsScreenProps) {
  return (
    <ScrollView
      contentContainerStyle={[styles.screenContent, { paddingBottom: 118 }]}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.pageTitle}>مركز التنبيهات والـ OTP</Text>
          <Text style={styles.pageSubtitle}>إشعارات العمليات ورموز التحقق للسحب النقدي</Text>
        </View>
        <Pressable onPress={onMarkAllRead} style={styles.smallActionBtn}>
          <Text style={styles.smallActionText}>قراءة الكل</Text>
        </Pressable>
      </View>

      {notifications.map((item) => (
        <NotificationCard
          key={item.id}
          item={item}
          onPress={() => onNotificationPress(item.id)}
        />
      ))}

      {notifications.length === 0 && (
        <View style={styles.emptyCard}>
          <MaterialCommunityIcons name="bell-sleep-outline" size={36} color={COLORS.faint} />
          <Text style={styles.emptyText}>صندوق الإشعارات فارغ حالياً.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    padding: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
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
  },
  smallActionBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 8,
  },
  smallActionText: {
    color: COLORS.primaryDark,
    fontSize: 11,
    fontWeight: "bold",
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
