import { Stack } from "expo-router";

import "../web-preview.css";
import { AuthProvider } from "../context/AuthContext";
import { LearningProgressProvider } from "../context/LearningProgressContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <LearningProgressProvider>
        <Stack screenOptions={{ contentStyle: { backgroundColor: "#ECECF3" } }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="auth"
            options={{
              title: "계정",
              animation: "slide_from_right",
              headerBackButtonDisplayMode: "minimal",
            }}
          />
          <Stack.Screen
            name="subject/[subjectId]"
            options={{
              title: "토픽 선택",
              headerBackButtonDisplayMode: "minimal",
            }}
          />
          <Stack.Screen
            name="lesson/[topicId]"
            options={{
              title: "단계별 학습",
              headerBackButtonDisplayMode: "minimal",
            }}
          />
        </Stack>
      </LearningProgressProvider>
    </AuthProvider>
  );
}
