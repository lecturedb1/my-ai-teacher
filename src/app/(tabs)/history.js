import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLearningRecords } from "../../hooks/useLearningRecords";

export default function HistoryScreen() {
  const { isReady, records } = useLearningRecords();
  const completedCount = records.filter(({ status }) => status === "completed").length;

  return (
    <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        {records.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.title}>
              {isReady ? "아직 학습 기록이 없어요" : "학습 기록을 불러오는 중이에요"}
            </Text>
            {isReady ? (
              <Text style={styles.meta}>토픽을 시작하면 이곳에 기록이 쌓여요.</Text>
            ) : null}
          </View>
        ) : (
          <>
            <Text style={styles.summary}>
              진행 중 {records.length - completedCount}개 · 완료 {completedCount}개
            </Text>
            {records.map((record) => {
              const completed = record.status === "completed";

              return (
                <View
                  key={record.topicId}
                  style={[styles.card, !completed && styles.inProgressCard]}
                >
                  <View style={styles.row}>
                    <View style={styles.fill}>
                      <Text style={styles.title}>{record.title}</Text>
                      <Text style={styles.meta}>{record.subjectTitle}</Text>
                    </View>
                    <Text style={[styles.status, completed && styles.completed]}>
                      {completed ? "완료" : "진행 중"}
                    </Text>
                  </View>
                  <View style={[styles.row, completed && styles.scoreRow]}>
                    <Text style={[styles.detail, styles.fill]}>
                      {completed
                        ? `퀴즈 ${record.score}점 · 첫 시도 정답 ${record.correctCount}/${record.totalCount}`
                        : `현재 ${record.currentStepIndex + 1}/${record.stepCount}단계`}
                    </Text>
                    {!completed ? (
                      <Pressable
                        onPress={() => router.push(`/lesson/${record.topicId}`)}
                        style={({ pressed }) => [styles.resumeButton, pressed && styles.pressed]}
                      >
                        <Text style={styles.resumeText}>이어서 학습하기 →</Text>
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#ECECF3" },
  content: { padding: 20, paddingTop: 24, paddingBottom: 28, gap: 12 },
  summary: { marginBottom: 2, color: "#383B50", fontSize: 14, fontWeight: "800" },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: "#EAE9F2",
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
  },
  inProgressCard: { paddingBottom: 6 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  fill: { flex: 1 },
  title: { color: "#20243D", fontSize: 15, fontWeight: "800" },
  meta: { marginTop: 5, color: "#6F7285", fontSize: 12 },
  status: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#EFECFF",
    color: "#594BCB",
    fontSize: 11,
    fontWeight: "700",
  },
  completed: { backgroundColor: "#E8F8EC", color: "#238A58" },
  scoreRow: { marginTop: 12 },
  detail: { color: "#383B50", fontSize: 13 },
  resumeButton: { minHeight: 44, justifyContent: "center" },
  resumeText: { color: "#594BCB", fontSize: 12, fontWeight: "800" },
  pressed: { opacity: 0.72 },
});
