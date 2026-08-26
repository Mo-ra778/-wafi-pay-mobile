import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CURRENCIES, Currency } from "../../data";
import { COLORS } from "../../constants/theme";

interface CurrencySelectorProps {
  selected: Currency;
  onSelect: (currency: Currency) => void;
}

export function CurrencySelector({ selected, onSelect }: CurrencySelectorProps) {
  return (
    <View style={styles.currencySelectRow}>
      {CURRENCIES.map((c) => (
        <Pressable
          key={c}
          onPress={() => onSelect(c)}
          style={[styles.currencyOption, selected === c && styles.currencyOptionActive]}
        >
          <Text style={[styles.currencyOptionText, selected === c && styles.currencyOptionTextActive]}>
            {c}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  currencySelectRow: {
    flexDirection: "row",
    gap: 8,
    marginVertical: 4,
  },
  currencyOption: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.bg,
  },
  currencyOptionActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  currencyOptionText: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  currencyOptionTextActive: {
    color: COLORS.primaryDark,
  },
});
