import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAuth } from "../context/AuthContext";
import { supabase } from "../services/supabase";

export default function AuthScreen() {
  const { isReady, user } = useAuth();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const isSigningUp = mode === "signup";
  const canSubmit =
    email.trim().includes("@") &&
    password.length >= 6 &&
    (mode === "login" || displayName.trim().length > 0) &&
    !isSubmitting;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setIsSubmitting(true);
    setMessage("");
    setNotice("");

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { display_name: displayName.trim() },
        },
      });

      if (error) {
        setMessage(error.message);
      } else if (!data.session) {
        setNotice("확인 메일을 보냈어요. 이메일을 확인한 뒤 로그인해 주세요.");
        setPassword("");
        setMode("login");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) setMessage(error.message);
    }

    setIsSubmitting(false);
  };

  useEffect(() => {
    if (!user) return;

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/settings");
    }
  }, [user]);

  if (!isReady || user) return null;

  return (
    <ScrollView
      style={styles.screen}
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>MY AI TEACHER</Text>
        <Text style={styles.title}>
          {isSigningUp ? "학습 계정을 만들어요" : "다시 만나 반가워요"}
        </Text>
        <Text style={styles.description}>
          다른 기기에서도 같은 계정으로 로그인할 수 있어요.
        </Text>
      </View>

      <View style={styles.modeRow}>
        <ModeButton
          active={!isSigningUp}
          label="로그인"
          onPress={() => {
            setMode("login");
            setMessage("");
          }}
        />
        <ModeButton
          active={isSigningUp}
          label="회원가입"
          onPress={() => {
            setMode("signup");
            setMessage("");
            setNotice("");
          }}
        />
      </View>

      <View style={styles.card}>
        {isSigningUp && (
          <View style={styles.field}>
            <Text style={styles.label}>업로드 이름</Text>
            <TextInput
              autoComplete="name"
              editable={!isSubmitting}
              onChangeText={setDisplayName}
              placeholder="콘텐츠에 표시할 이름"
              placeholderTextColor="#777B91"
              style={styles.input}
              value={displayName}
            />
          </View>
        )}

        <Text style={styles.label}>이메일</Text>
        <TextInput
          autoCapitalize="none"
          autoComplete="email"
          editable={!isSubmitting}
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="name@example.com"
          placeholderTextColor="#777B91"
          style={styles.input}
          value={email}
        />
        <Text style={[styles.label, styles.passwordLabel]}>비밀번호</Text>
        <TextInput
          autoCapitalize="none"
          autoComplete={
            mode === "login" ? "current-password" : "new-password"
          }
          editable={!isSubmitting}
          onChangeText={setPassword}
          placeholder="6자 이상 입력"
          placeholderTextColor="#777B91"
          secureTextEntry
          style={styles.input}
          value={password}
        />

        {message ? <Text style={styles.message}>{message}</Text> : null}
        {notice ? <Text style={styles.notice}>{notice}</Text> : null}

        <Pressable
          disabled={!canSubmit}
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.primaryButton,
            !canSubmit && styles.disabledButton,
            pressed && styles.pressed,
          ]}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryButtonText}>
              {isSigningUp ? "계정 만들기" : "로그인"}
            </Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}

function ModeButton({ active, label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.modeButton, active && styles.activeModeButton]}
    >
      <Text style={[styles.modeButtonText, active && styles.activeModeButtonText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FAFAFE" },
  container: { paddingHorizontal: 20, paddingBottom: 32 },
  hero: { marginTop: 28 },
  eyebrow: { color: "#6B5DE7", fontSize: 11, fontWeight: "900" },
  title: { color: "#20243D", fontSize: 25, fontWeight: "900", marginTop: 9 },
  description: { color: "#676C83", fontSize: 13, lineHeight: 21, marginTop: 10 },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#EAE9F2",
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 16,
    padding: 18,
  },
  modeRow: {
    backgroundColor: "#F5F3FF",
    borderRadius: 14,
    flexDirection: "row",
    marginTop: 26,
    padding: 4,
  },
  modeButton: {
    alignItems: "center",
    borderRadius: 11,
    flex: 1,
    justifyContent: "center",
    minHeight: 44,
  },
  activeModeButton: { backgroundColor: "#FFFFFF" },
  modeButtonText: { color: "#676C83", fontSize: 13, fontWeight: "800" },
  activeModeButtonText: { color: "#6B5DE7" },
  field: { marginBottom: 17 },
  label: { color: "#20243D", fontSize: 12, fontWeight: "800" },
  passwordLabel: { marginTop: 17 },
  input: {
    backgroundColor: "#FAFAFE",
    borderColor: "#EAE9F2",
    borderRadius: 12,
    borderWidth: 1,
    color: "#20243D",
    fontSize: 14,
    marginTop: 8,
    minHeight: 50,
    paddingHorizontal: 14,
  },
  message: { color: "#D64B4B", fontSize: 12, marginTop: 12 },
  notice: {
    backgroundColor: "#EDFBF4",
    borderRadius: 10,
    color: "#276749",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 12,
    padding: 11,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#6B5DE7",
    borderRadius: 13,
    justifyContent: "center",
    marginTop: 20,
    minHeight: 50,
  },
  primaryButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "900" },
  disabledButton: { opacity: 0.45 },
  pressed: { opacity: 0.72 },
});
