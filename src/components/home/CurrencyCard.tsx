import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Currency, money, UserProfile } from "../../data";
import { CARD_THEMES } from "../../constants/theme";

interface CurrencyCardProps {
  currency: Currency;
  balance: number;
  isVisible: boolean;
  user: UserProfile;
  onToggleVisibility: () => void;
}

export function CurrencyCard({
  currency,
  balance,
  isVisible,
  user,
  onToggleVisibility,
}: CurrencyCardProps) {
  const theme = CARD_THEMES[currency] || CARD_THEMES.YER;

  return (
    <View style={[styles.heroCardContainer, { backgroundColor: theme.bg }]}>
      {/* Background Ambient Circles */}
      <View style={[styles.cardDecor1, { backgroundColor: theme.pattern }]} />
      <View style={[styles.cardDecor2, { backgroundColor: theme.pattern }]} />

      {/* Card Top Row: Chip, Contactless, Currency Name & Eye Toggle */}
      <View style={styles.cardHeaderRow}>
        <View style={styles.chipRow}>
          <View style={styles.goldChip}>
            <View style={styles.chipInner} />
          </View>
          <MaterialCommunityIcons
            name="contactless-payment"
            size={24}
            color="rgba(255,255,255,0.75)"
            style={{ marginLeft: 8 }}
          />
        </View>

        <View style={styles.cardCurrencyBadge}>
          <Text style={styles.cardCurrencyTitle}>{theme.name}</Text>
          <Pressable
            onPress={onToggleVisibility}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.cardEyeButton}
          >
            <MaterialCommunityIcons
              name={isVisible ? "eye-outline" : "eye-off-outline"}
              size={20}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      </View>

      {/* Card Center: Large Bold Balance */}
      <View style={styles.cardBalanceSection}>
        <Text style={styles.balanceLabel}>الرصيد المتاح</Text>
        <Text style={styles.heroBalanceText} numberOfLines={1} adjustsFontSizeToFit>
          {isVisible ? money(balance || 0, currency) : "••••••••••"}
        </Text>
      </View>

      {/* Card Footer: Account Number & Status */}
      <View style={styles.cardFooterRow}>
        <View>
          <Text style={styles.cardHolderLabel}>رقم المحفظة المعتمد</Text>
          <Text style={styles.cardHolderNumber}>
            WAL-{currency}-{user.phone.slice(-6)}
          </Text>
        </View>
        <View style={styles.vipBadge}>
          <MaterialCommunityIcons name="check-decagram" size={14} color={theme.accent} />
          <Text style={[styles.vipBadgeText, { color: theme.accent }]}>محفظة رئيسية</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCardContainer: {
    width: "100%",
    minHeight: 180,
    borderRadius: 24,
    padding: 20,
    justifyContent: "space-between",
    position: "relative",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
    marginBottom: 20,
  },
  cardDecor1: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -40,
    left: -40,
    opacity: 0.3,
  },
  cardDecor2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    bottom: -40,
    right: -30,
    opacity: 0.25,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chipRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  goldChip: {
    width: 34,
    height: 26,
    borderRadius: 6,
    backgroundColor: "#F59E0B",
    padding: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  chipInner: {
    width: 22,
    height: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.25)",
  },
  cardCurrencyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  cardCurrencyTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  cardEyeButton: {
    padding: 2,
  },
  cardBalanceSection: {
    marginVertical: 8,
  },
  balanceLabel: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 11,
    fontWeight: "600",
    textAlign: "right",
  },
  heroBalanceText: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    textAlign: "right",
    letterSpacing: 0.5,
  },
  cardFooterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  cardHolderLabel: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 9,
    fontWeight: "600",
    textAlign: "right",
  },
  cardHolderNumber: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  vipBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  vipBadgeText: {
    fontSize: 10,
    fontWeight: "bold",
  },
});
