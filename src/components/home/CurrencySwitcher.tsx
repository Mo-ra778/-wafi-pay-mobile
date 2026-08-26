import React from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { CURRENCIES, Currency } from "../../data";
import { CARD_THEMES, COLORS } from "../../constants/theme";

interface CurrencySwitcherProps {
  activeCurrency: Currency;
  onSelectCurrency: (currency: Currency) => void;
}

export function CurrencySwitcher({ activeCurrency, onSelectCurrency }: CurrencySwitcherProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.currencyPillSwitcher}
    >
      {CURRENCIES.map((c) => {
        const theme = CARD_THEMES[c];
        const isSelected = activeCurrency === c;
        return (
          <Pressable
            key={c}
            onPress={() => onSelectCurrency(c)}
            style={[
              styles.currencyPillItem,
              isSelected && { backgroundColor: theme.bg, borderColor: theme.bg },
            ]}
          >
            <Text style={styles.currencyPillFlag}>{theme.flag}</Text>
            <Text
              style={[
                styles.currencyPillCode,
                isSelected ? { color: "#FFFFFF", fontWeight: "900" } : { color: COLORS.inkSoft },
              ]}
            >
              {c}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  currencyPillSwitcher: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  currencyPillItem: {
    flex: 1,
    minWidth: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FFFFFF",
  },
  currencyPillFlag: {
    fontSize: 12,
  },
  currencyPillCode: {
    fontSize: 12,
    fontWeight: "bold",
  },
});
