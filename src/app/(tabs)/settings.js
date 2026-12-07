import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../services/supabase";

export default function SettingsScreen() {
  const { isReady, user } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [message, setMessage] = useState("");
  const displayName = user?.user_metadata?.display_name;

  const handleLogout = async () => {
    setIsSigningOut(true);
    setMessage("");
    const { error } = await supabase.auth.signOut();
    if (error) setMessage(error.message);
    setIsSigningOut(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>계정</Text>

      <View style={styles.card}>
        {!isReady ? (
          <View style={styles.accountRow}>
            <ActivityIndicator color="#6B5DE7" />
            <Text style={styles.description}>로그인 상태를 확인하고 있어요.</Text>
          </View>
        ) : (
          <View style={styles.accountRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user
                  ? (displayName?.[0] || user.email?.[0] || "U").toUpperCase()
                  : "👤"}
              </Text>
            </View>
            <View style={styles.accountCopy}>
              <Text style={styles.accountName} numberOfLines={1}>
                {user ? displayName || "사용자" : "로그인이 필요해요"}
              </Text>
              <Text style={styles.description} numberOfLines={user ? 1 : undefined}>
                {user ? user.email : "학습 계정으로 로그인해 보세요."}
              </Text>
            </View>
            <Pressable
              disabled={isSigningOut}
              onPress={user ? handleLogout : () => router.push("/auth")}
              style={({ pressed }) => [
                styles.button,
                user && styles.secondaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.buttonText, user && styles.secondaryButtonText]}>
                {user ? (isSigningOut ? "처리 중…" : "로그아웃") : "로그인"}
              </Text>
            </Pressable>
          </View>
        )}
        {message ? <Text style={styles.message}>{message}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAFAFE", paddingHorizontal: 20 },
  sectionTitle: {
    color: "#20243D",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 14,
    marginTop: 28,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#EAE9F2",
    borderRadius: 18,
    borderWidth: 1,
    padding: 15,
  },
  accountRow: { alignItems: "center", flexDirection: "row", gap: 11, minHeight: 46 },
  avatar: {
    alignItems: "center",
    backgroundColor: "#EFECFF",
    borderRadius: 15,
    height: 46,
    justifyContent: "center",
    width: 46,
  },
  avatarText: { color: "#6B5DE7", fontSize: 17, fontWeight: "900" },
  accountCopy: { flex: 1 },
  accountName: { color: "#20243D", fontSize: 13, fontWeight: "900" },
  description: { color: "#676C83", fontSize: 11, lineHeight: 16, marginTop: 4 },
  button: {
    alignItems: "center",
    backgroundColor: "#6B5DE7",
    borderRadius: 10,
    justifyContent: "center",
    minHeight: 44,
    paddingHorizontal: 14,
  },
  buttonText: { color: "#FFFFFF", fontSize: 12, fontWeight: "900" },
  message: { color: "#D64B4B", fontSize: 12, marginTop: 12 },
  secondaryButton: { backgroundColor: "#F5F3FF" },
  secondaryButtonText: { color: "#676C83" },
  pressed: { opacity: 0.72 },
});
