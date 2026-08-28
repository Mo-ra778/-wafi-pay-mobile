import React, { useRef } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Currency, money, UserProfile } from "../../data";
import { CARD_THEMES } from "../../constants/theme";

interface CurrencyCardsCarouselProps {
  user: UserProfile;
  balances: Record<Currency, number>;
  visibility: Record<Currency, boolean>;
  activeCard: Currency;
  onSelectCurrency: (currency: Currency) => void;
  onToggleVisibility: (currency: Currency) => void;
}

const CURRENCIES: Currency[] = ["YER", "SAR", "USD", "EUR"];
const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = SCREEN_WIDTH - 44;
const CARD_GAP = 12;

export function CurrencyCardsCarousel({
  user,
  balances,
  visibility,
  activeCard,
  onSelectCurrency,
  onToggleVisibility,
}: CurrencyCardsCarouselProps) {
  const scrollRef = useRef<ScrollView>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (CARD_WIDTH + CARD_GAP));
    const clampedIndex = Math.max(0, Math.min(index, CURRENCIES.length - 1));
    const currentCurrency = CURRENCIES[clampedIndex];
    if (currentCurrency && currentCurrency !== activeCard) {
      onSelectCurrency(currentCurrency);
    }
  };

  const scrollToCurrency = (curr: Currency, index: number) => {
    onSelectCurrency(curr);
    scrollRef.current?.scrollTo({
      x: index * (CARD_WIDTH + CARD_GAP),
      animated: true,
    });
  };

  return (
    <View style={styles.container}>
      {/* Horizontal Swipeable Cards Slider */}
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_GAP}
        decelerationRate="fast"
        snapToAlignment="start"
        contentContainerStyle={styles.scrollContainer}
        onMomentumScrollEnd={handleScroll}
      >
        {CURRENCIES.map((curr, idx) => {
          const theme = CARD_THEMES[curr] || CARD_THEMES.YER;
          const isVisible = visibility[curr] ?? true;
          const balance = balances[curr] || 0;

          return (
            <View
              key={curr}
              style={[
                styles.heroCard,
                {
                  backgroundColor: theme.bg,
                  width: CARD_WIDTH,
                  marginRight: idx === CURRENCIES.length - 1 ? 0 : CARD_GAP,
                },
              ]}
            >
              {/* Luxury Ambient Circles */}
              <View style={[styles.cardDecor1, { backgroundColor: theme.pattern }]} />
              <View style={[styles.cardDecor2, { backgroundColor: theme.pattern }]} />

              {/* Top Row: Chip, Contactless, Flag, Name, Eye Toggle */}
              <View style={styles.cardHeaderRow}>
                <View style={styles.chipRow}>
                  <View style={styles.goldChip}>
                    <View style={styles.chipInner} />
                  </View>
                  <MaterialCommunityIcons
                    name="contactless-payment"
                    size={22}
                    color="rgba(255,255,255,0.75)"
                    style={{ marginLeft: 8 }}
                  />
                </View>

                <View style={styles.badgeGroup}>
                  <View style={styles.currencyPill}>
                    <Text style={styles.currencyFlag}>{theme.flag}</Text>
                    <Text style={styles.currencyTitle}>{theme.name}</Text>
                  </View>
                  <Pressable
                    onPress={() => onToggleVisibility(curr)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    style={styles.eyeBtn}
                  >
                    <MaterialCommunityIcons
                      name={isVisible ? "eye-outline" : "eye-off-outline"}
                      size={18}
                      color="#FFFFFF"
                    />
                  </Pressable>
                </View>
              </View>

              {/* Center: Large Balance */}
              <View style={styles.cardBalanceSection}>
                <Text style={styles.balanceLabel}>الرصيد المتاح</Text>
                <Text style={styles.heroBalanceText} numberOfLines={1} adjustsFontSizeToFit>
                  {isVisible ? money(balance, curr) : "••••••••••"}
                </Text>
              </View>

              {/* Bottom Row: Account Number & Status */}
              <View style={styles.cardFooterRow}>
                <View>
                  <Text style={styles.cardHolderLabel}>رقم المحفظة المعتمد</Text>
                  <Text style={styles.cardHolderNumber}>
                    WAL-{curr}-{user.phone ? user.phone.slice(-6) : "889900"}
                  </Text>
                </View>
                <View style={styles.vipBadge}>
                  <MaterialCommunityIcons name="check-decagram" size={13} color={theme.accent} />
                  <Text style={[styles.vipBadgeText, { color: theme.accent }]}>محفظة نشطة</Text>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Interactive Pagination Dots & Pills */}
      <View style={styles.paginationRow}>
        {CURRENCIES.map((curr, idx) => {
          const isActive = curr === activeCard;
          const theme = CARD_THEMES[curr];
          return (
            <Pressable
              key={curr}
              onPress={() => scrollToCurrency(curr, idx)}
              style={[
                styles.dotPill,
                isActive ? styles.dotPillActive : styles.dotPillInactive,
              ]}
            >
              <View
                style={[
                  styles.dotIndicator,
                  { backgroundColor: isActive ? "#0D9488" : "#CBD5E1" },
                ]}
              />
              <Text
                style={[
                  styles.dotText,
                  { color: isActive ? "#0F172A" : "#64748B", fontWeight: isActive ? "800" : "500" },
                ]}
              >
                {theme.symbol} {curr}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  scrollContainer: {
    paddingHorizontal: 0,
  },
  heroCard: {
    minHeight: 185,
    borderRadius: 24,
    padding: 20,
    justifyContent: "space-between",
    position: "relative",
    overflow: "hidden",
    shadowColor: "#064D45",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 6,
  },
  cardDecor1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -50,
    left: -50,
    opacity: 0.35,
  },
  cardDecor2: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    bottom: -45,
    right: -35,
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
  badgeGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  currencyPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  currencyFlag: {
    fontSize: 12,
  },
  currencyTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  eyeBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 6,
    borderRadius: 10,
  },
  cardBalanceSection: {
    marginVertical: 10,
  },
  balanceLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 11,
    fontWeight: "600",
    textAlign: "right",
    marginBottom: 2,
  },
  heroBalanceText: {
    color: "#FFFFFF",
    fontSize: 27,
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
    color: "rgba(255,255,255,0.68)",
    fontSize: 9,
    fontWeight: "600",
    textAlign: "right",
  },
  cardHolderNumber: {
    color: "rgba(255,255,255,0.92)",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  vipBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  vipBadgeText: {
    fontSize: 10,
    fontWeight: "bold",
  },
  paginationRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },
  dotPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  dotPillActive: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  dotPillInactive: {
    backgroundColor: "transparent",
  },
  dotIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotText: {
    fontSize: 11,
  },
});
