import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api, DEFAULT_LAN_IP, LOCAL_API_URL, CLOUD_API_URL } from "../../services/api";
import { COLORS } from "../../constants/theme";

interface ServerSettingsModalProps {
  visible: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

export function ServerSettingsModal({ visible, onClose, onSaved }: ServerSettingsModalProps) {
  const insets = useSafeAreaInsets();
  const [url, setUrl] = useState("");
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    if (visible) {
      setUrl(api.getBaseUrl());
      setTestResult(null);
    }
  }, [visible]);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await api.testConnection(url);
      setTestResult(res);
    } catch (e: any) {
      setTestResult({ ok: false, message: e.message || "فشل الاتصال." });
    } finally {
      setTesting(false);
    }
  };

  const handleSave = async () => {
    await api.setBaseUrl(url);
    if (onSaved) onSaved();
    onClose();
  };

  const handleResetDefault = async () => {
    const defaultUrl = await api.resetDefaultBaseUrl();
    setUrl(defaultUrl);
    setTestResult(null);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.keyboardView}
        >
          <View style={[styles.modalCard, { paddingBottom: Math.max(insets.bottom + 16, 24) }]}>
            {/* Modal Header */}
            <View style={styles.headerRow}>
              <View style={styles.headerTitleWrap}>
                <View style={styles.iconCircle}>
                  <MaterialCommunityIcons name="server-network" size={22} color="#0D9488" />
                </View>
                <View>
                  <Text style={styles.title}>إعدادات خادم الـ API</Text>
                  <Text style={styles.subtitle}>تخصيص واختبار رابط السيرفر المالي (Laravel)</Text>
                </View>
              </View>
              <Pressable onPress={onClose} style={styles.closeBtn} hitSlop={10}>
                <MaterialCommunityIcons name="close" size={20} color={COLORS.muted} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              {/* Info Note */}
              <View style={styles.infoBox}>
                <MaterialCommunityIcons name="information-outline" size={18} color="#0D9488" />
                <Text style={styles.infoText}>
                  إذا كنت تختبر التطبيق من الهاتف عبر Expo Go، تأكد من إدخال الـ IP المحلي لجهاز الكمبيوتر (مثل: {DEFAULT_LAN_IP}:8000).
                </Text>
              </View>

              {/* Input URL */}
              <View style={styles.inputBlock}>
                <Text style={styles.inputLabel}>عنوان الـ API Base URL الكامل</Text>
                <View style={styles.inputWrapper}>
                  <MaterialCommunityIcons name="link-variant" size={20} color={COLORS.muted} />
                  <TextInput
                    value={url}
                    onChangeText={(val) => {
                      setUrl(val);
                      setTestResult(null);
                    }}
                    placeholder="http://192.168.0.40:8000/api"
                    placeholderTextColor="#94A3B8"
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={styles.textInput}
                  />
                </View>
              </View>

              {/* Quick Presets for Local vs Cloud Switching */}
              <View style={styles.presetsRow}>
                <Pressable
                  onPress={() => {
                    setUrl(LOCAL_API_URL);
                    setTestResult(null);
                  }}
                  style={[
                    styles.presetBtn,
                    url === LOCAL_API_URL && styles.presetBtnActive,
                  ]}
                >
                  <MaterialCommunityIcons
                    name="lan-connect"
                    size={14}
                    color={url === LOCAL_API_URL ? "#FFFFFF" : "#0D9488"}
                  />
                  <Text
                    style={[
                      styles.presetText,
                      url === LOCAL_API_URL && styles.presetTextActive,
                    ]}
                  >
                    السيرفر المحلي (LAN)
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    setUrl(CLOUD_API_URL);
                    setTestResult(null);
                  }}
                  style={[
                    styles.presetBtn,
                    url === CLOUD_API_URL && styles.presetBtnActive,
                  ]}
                >
                  <MaterialCommunityIcons
                    name="cloud-check-outline"
                    size={14}
                    color={url === CLOUD_API_URL ? "#FFFFFF" : "#0D9488"}
                  />
                  <Text
                    style={[
                      styles.presetText,
                      url === CLOUD_API_URL && styles.presetTextActive,
                    ]}
                  >
                    السيرفر السحابي (Cloud)
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    setUrl("http://127.0.0.1:8000/api");
                    setTestResult(null);
                  }}
                  style={[
                    styles.presetBtn,
                    url === "http://127.0.0.1:8000/api" && styles.presetBtnActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.presetText,
                      url === "http://127.0.0.1:8000/api" && styles.presetTextActive,
                    ]}
                  >
                    Localhost
                  </Text>
                </Pressable>
              </View>

              {/* Test Result Message */}
              {testResult && (
                <View
                  style={[
                    styles.resultBox,
                    testResult.ok ? styles.resultSuccess : styles.resultError,
                  ]}
                >
                  <MaterialCommunityIcons
                    name={testResult.ok ? "check-circle" : "alert-circle"}
                    size={20}
                    color={testResult.ok ? "#10B981" : "#E11D48"}
                  />
                  <Text
                    style={[
                      styles.resultText,
                      testResult.ok ? { color: "#065F46" } : { color: "#9F1239" },
                    ]}
                  >
                    {testResult.message}
                  </Text>
                </View>
              )}

              {/* Actions */}
              <View style={styles.actionsRow}>
                <Pressable
                  onPress={handleTest}
                  disabled={testing}
                  style={[styles.testBtn, testing && { opacity: 0.7 }]}
                >
                  {testing ? (
                    <ActivityIndicator size="small" color="#0D9488" />
                  ) : (
                    <>
                      <MaterialCommunityIcons name="lightning-bolt" size={18} color="#0D9488" />
                      <Text style={styles.testBtnText}>فحص الاتصال</Text>
                    </>
                  )}
                </Pressable>

                <Pressable onPress={handleSave} style={styles.saveBtn}>
                  <MaterialCommunityIcons name="content-save-check" size={18} color="#FFFFFF" />
                  <Text style={styles.saveBtnText}>حفظ وتطبيق</Text>
                </Pressable>
              </View>

              <Pressable onPress={handleResetDefault} style={styles.resetBtn}>
                <Text style={styles.resetBtnText}>استعادة الإعدادات الافتراضية</Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.6)",
    justifyContent: "flex-end",
  },
  keyboardView: {
    width: "100%",
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: "85%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerTitleWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#CCFBF1",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.ink,
    textAlign: "right",
  },
  subtitle: {
    fontSize: 11,
    color: COLORS.muted,
    textAlign: "right",
  },
  closeBtn: {
    padding: 6,
    backgroundColor: "#F1F5F9",
    borderRadius: 10,
  },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#F0FDFA",
    borderWidth: 1,
    borderColor: "#99F6E4",
    padding: 12,
    borderRadius: 12,
    gap: 8,
    marginBottom: 14,
  },
  infoText: {
    flex: 1,
    fontSize: 11,
    color: "#0F766E",
    lineHeight: 17,
    textAlign: "right",
  },
  inputBlock: {
    gap: 6,
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.inkSoft,
    textAlign: "right",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  textInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 13,
    color: COLORS.ink,
    direction: "ltr",
    textAlign: "left",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  presetsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 14,
  },
  presetBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#F1F5F9",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  presetBtnActive: {
    backgroundColor: "#0D9488",
    borderColor: "#0D9488",
  },
  presetText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#475569",
  },
  presetTextActive: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  resultBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 10,
    gap: 8,
    marginBottom: 14,
  },
  resultSuccess: {
    backgroundColor: "#ECFDF5",
    borderWidth: 1,
    borderColor: "#A7F3D0",
  },
  resultError: {
    backgroundColor: "#FFE4E6",
    borderWidth: 1,
    borderColor: "#FECDD3",
  },
  resultText: {
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "right",
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 6,
  },
  testBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#F0FDFA",
    borderWidth: 1.5,
    borderColor: "#0D9488",
    paddingVertical: 12,
    borderRadius: 12,
  },
  testBtnText: {
    color: "#0D9488",
    fontSize: 13,
    fontWeight: "bold",
  },
  saveBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#0D9488",
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: "#0D9488",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  resetBtn: {
    alignItems: "center",
    marginTop: 14,
    paddingVertical: 6,
  },
  resetBtnText: {
    fontSize: 11,
    color: COLORS.muted,
    textDecorationLine: "underline",
  },
});
