import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CURRENCIES, Currency, currencyMeta } from "../../data";
import { COLORS } from "../../constants/theme";

interface CurrencySelectorProps {
  selected: Currency;
  onSelect: (currency: Currency) => void;
  disabledCurrency?: Currency;
}

export function CurrencySelector({
  selected,
  onSelect,
  disabledCurrency,
}: CurrencySelectorProps) {
  return (
    <View style={styles.currencySelectRow}>
      {CURRENCIES.map((c) => {
        const isSelected = selected === c;
        const isDisabled = disabledCurrency === c;
        const meta = currencyMeta[c];

        return (
          <Pressable
            key={c}
            disabled={isDisabled}
            onPress={() => onSelect(c)}
            style={[
              styles.currencyOption,
              isSelected && styles.currencyOptionActive,
              isDisabled && styles.currencyOptionDisabled,
            ]}
          >
            <Text style={[styles.currencyFlag, isDisabled && { opacity: 0.4 }]}>{meta.flag}</Text>
            <Text
              style={[
                styles.currencyOptionText,
                isSelected && styles.currencyOptionTextActive,
                isDisabled && styles.currencyOptionTextDisabled,
              ]}
            >
              {c}
            </Text>
            {isDisabled && (
              <View style={styles.disabledBadge}>
                <Text style={styles.disabledBadgeText}>محددة</Text>
              </View>
            )}
          </Pressable>
        );
      })}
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
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    gap: 2,
    position: "relative",
  },
  currencyFlag: {
    fontSize: 14,
  },
  currencyOptionActive: {
    borderColor: "#0D9488",
    backgroundColor: "#CCFBF1",
    shadowColor: "#0D9488",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  currencyOptionDisabled: {
    borderColor: "#E2E8F0",
    backgroundColor: "#F1F5F9",
    opacity: 0.55,
  },
  currencyOptionText: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.ink,
  },
  currencyOptionTextActive: {
    color: "#0F766E",
    fontWeight: "900",
  },
  currencyOptionTextDisabled: {
    color: "#94A3B8",
    fontWeight: "500",
  },
  disabledBadge: {
    position: "absolute",
    top: -6,
    backgroundColor: "#94A3B8",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 6,
  },
  disabledBadgeText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "bold",
  },
});
