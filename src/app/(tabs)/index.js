import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { getTopicsBySubject, subjects } from "../../data";
import { useLearningRecords } from "../../hooks/useLearningRecords";

function SubjectCard({ subject }) {
  return (
    <Pressable
      onPress={() => router.push(`/subject/${subject.id}`)}
      style={({ pressed }) => [
        styles.subjectCard,
        pressed && styles.subjectCardPressed,
      ]}
    >
      <View style={[styles.iconBadge, { backgroundColor: subject.accent }]}>
        <Text style={styles.subjectIcon}>{subject.icon}</Text>
      </View>
      <Text style={styles.subjectTitle}>{subject.title}</Text>
      <Text style={styles.subjectMeta}>
        주제 {getTopicsBySubject(subject.id).length}개 · 초급
      </Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const { isReady, records } = useLearningRecords();
  const recent = records.find((record) => record.status === "in_progress") ?? records[0];
  const completed = recent?.status === "completed";

  return (
    <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.featuredCard}>
          <View pointerEvents="none" style={styles.cardDecorationLarge} />
          <View pointerEvents="none" style={styles.cardDecorationSmall} />
          <View style={styles.resumeTag}>
            <Text style={styles.resumeTagText}>📖 최근 학습</Text>
          </View>
          {recent ? (
            <>
              <Text style={styles.featuredTitle}>{recent.title}</Text>
              <Text style={styles.featuredText}>
                {completed
                  ? `학습 완료 · 퀴즈 ${recent.score}점`
                  : `진행 중 · ${recent.currentStepIndex + 1}/${recent.stepCount}단계`}
              </Text>
              {!completed ? (
                <Pressable
                  onPress={() => router.push(`/lesson/${recent.topicId}`)}
                  style={({ pressed }) => [
                    styles.resumeButton,
                    pressed && styles.subjectCardPressed,
                  ]}
                >
                  <Text style={styles.resumeButtonText}>이어서 학습하기 →</Text>
                </Pressable>
              ) : null}
            </>
          ) : (
            <>
              <Text style={styles.featuredTitle}>
                {isReady ? "아직 시작한 학습이 없어요" : "학습 기록을 불러오는 중이에요"}
              </Text>
              {isReady ? (
                <Text style={styles.featuredText}>
                  과목과 주제를 선택하면 이곳에서 바로 이어갈 수 있어요.
                </Text>
              ) : null}
            </>
          )}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>과목 선택</Text>
          <Text style={styles.sectionMeta}>총 {subjects.length}개 과목</Text>
        </View>

        <View style={styles.subjectGrid}>
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ECECF3",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 28,
  },
  featuredCard: {
    position: "relative",
    overflow: "hidden",
    minHeight: 150,
    paddingHorizontal: 20,
    paddingVertical: 16,
    justifyContent: "center",
    backgroundColor: "#594BCB",
    borderRadius: 24,
    shadowColor: "#594BCB",
    shadowOffset: { width: 0, height: 9 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 5,
  },
  resumeTag: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 15,
    borderRadius: 9,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  resumeTagText: { color: "#FFFFFF", fontSize: 11, fontWeight: "800" },
  featuredTitle: {
    maxWidth: "86%",
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: -0.4,
  },
  featuredText: {
    maxWidth: "82%",
    marginTop: 8,
    color: "rgba(255,255,255,0.75)",
    fontSize: 12,
    lineHeight: 18,
  },
  resumeButton: {
    alignSelf: "flex-start",
    minHeight: 44,
    marginTop: 12,
    paddingHorizontal: 14,
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  resumeButtonText: { color: "#594BCB", fontSize: 12, fontWeight: "800" },
  cardDecorationLarge: {
    position: "absolute",
    width: 116,
    height: 116,
    right: -36,
    top: -32,
    borderRadius: 58,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  cardDecorationSmall: {
    position: "absolute",
    width: 58,
    height: 58,
    right: 32,
    bottom: -28,
    borderRadius: 29,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  sectionHeader: {
    marginTop: 32,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    color: "#20243D",
    fontSize: 19,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  sectionMeta: { color: "#989BAD", fontSize: 11, fontWeight: "600" },
  subjectGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  subjectCard: {
    width: "48.3%",
    paddingHorizontal: 16,
    paddingVertical: 13,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAE9F2",
    borderRadius: 20,
    shadowColor: "#20243D",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 1,
  },
  subjectCardPressed: { opacity: 0.7 },
  iconBadge: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  subjectIcon: { fontSize: 23 },
  subjectTitle: {
    marginTop: 11,
    color: "#20243D",
    fontSize: 16,
    fontWeight: "900",
  },
  subjectMeta: {
    marginTop: 8,
    color: "#989BAD",
    fontSize: 10,
    fontWeight: "600",
  },
});
