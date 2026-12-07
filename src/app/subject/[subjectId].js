import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLearningProgress } from "../../context/LearningProgressContext";
import {
  GENERATED_LESSONS_STORAGE_KEY,
  getLessonByTopicId,
  getSubject,
  getTopicsBySubject,
} from "../../data";

function formatGeneratedDescription(description = "") {
  const lastComma = description.lastIndexOf(",");
  return [...description].length === 20 && lastComma > 0
    ? description.slice(0, lastComma).trimEnd()
    : description;
}

export default function SubjectScreen() {
  const { subjectId } = useLocalSearchParams();
  const subject = getSubject(subjectId);
  const [generatedTopics, setGeneratedTopics] = useState([]);
  const { progressByTopic } = useLearningProgress();

  useEffect(() => {
    if (!subject) return;

    async function loadGeneratedTopics() {
      try {
        const stored = await AsyncStorage.getItem(GENERATED_LESSONS_STORAGE_KEY);
        const lessons = JSON.parse(stored ?? "[]");
        const addedLessons = lessons.filter(
          (lesson) => lesson.addedToTopics && lesson.subjectTitle === subject.title,
        );
        const topics = addedLessons.map((lesson) => ({
          id: `ai-${lesson.id}`,
          title: lesson.topicTitle,
          description: formatGeneratedDescription(lesson.description),
          stepCount: lesson.steps?.length ?? 0,
        }));
        setGeneratedTopics(topics);
      } catch {
        setGeneratedTopics([]);
      }
    }

    loadGeneratedTopics();
  }, [subject]);

  const subjectTopics = [...getTopicsBySubject(subjectId), ...generatedTopics];

  if (!subject) {
    return (
      <SafeAreaView edges={["left", "right", "bottom"]} style={styles.safeArea}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>과목을 찾을 수 없어요</Text>
          <Text style={styles.emptyText}>
            이전 화면에서 과목을 다시 선택해 주세요.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, { backgroundColor: subject.accent }]}>
          <View style={styles.heroIconBadge}>
            <Text style={styles.heroIcon}>{subject.icon}</Text>
          </View>
          <View style={styles.flex}>
            <Text style={styles.heroTitle}>{subject.title}</Text>
            <Text style={styles.heroDescription}>{subject.description}</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>토픽</Text>
          <Text style={styles.sectionMeta}>{subjectTopics.length}개 주제</Text>
        </View>
        <Text style={styles.subtitle}>하나씩 배운 뒤 퀴즈로 확인해요.</Text>

        <View style={styles.topicList}>
          {subjectTopics.map((topic, index) => {
            const stepCount = topic.stepCount ?? getLessonByTopicId(topic.id).length;
            const progress = progressByTopic[topic.id];
            const completed = progress?.status === "completed";

            return (
              <Pressable
                key={topic.id}
                disabled={stepCount === 0}
                onPress={() => router.push(`/lesson/${topic.id}`)}
                style={({ pressed }) => [
                  styles.topicRow,
                  pressed && styles.topicRowPressed,
                ]}
              >
                <View style={styles.topicNumber}>
                  <Text style={styles.topicNumberText}>
                    {String(index + 1).padStart(2, "0")}
                  </Text>
                </View>
                <View style={styles.flex}>
                  <Text style={styles.topicTitle}>{topic.title}</Text>
                  <Text style={styles.topicDescription}>
                    {topic.description}
                  </Text>
                </View>
                {stepCount > 0 ? (
                  <>
                    {progress ? (
                      <Text style={[styles.status, completed && styles.completed]}>
                        {completed
                          ? "완료"
                          : `진행 중 · ${progress.currentStepIndex + 1}/${stepCount}`}
                      </Text>
                    ) : null}
                    <Text style={styles.arrow}>›</Text>
                  </>
                ) : (
                  <Text style={styles.pendingText}>준비 중</Text>
                )}
              </Pressable>
            );
          })}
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
    paddingTop: 14,
    paddingBottom: 28,
  },
  hero: {
    minHeight: 96,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "#E1E0E9",
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  heroIconBadge: {
    width: 54,
    height: 54,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  heroIcon: { fontSize: 27 },
  flex: { flex: 1 },
  heroTitle: {
    color: "#20243D",
    fontSize: 19,
    fontWeight: "900",
  },
  heroDescription: {
    marginTop: 7,
    color: "#6F7285",
    fontSize: 11,
    lineHeight: 17,
  },
  sectionHeader: {
    marginTop: 28,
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
  subtitle: {
    marginTop: 7,
    marginBottom: 15,
    color: "#989BAD",
    fontSize: 12,
  },
  topicList: { gap: 10 },
  topicRow: {
    minHeight: 68,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: "#EAE9F2",
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
  },
  topicRowPressed: { opacity: 0.72 },
  topicNumber: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFECFF",
  },
  topicNumberText: { color: "#6B5DE7", fontSize: 11, fontWeight: "900" },
  topicTitle: { color: "#20243D", fontSize: 13, fontWeight: "800" },
  topicDescription: { marginTop: 6, color: "#989BAD", fontSize: 10 },
  arrow: { color: "#B6B8C5", fontSize: 24 },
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
  pendingText: { color: "#6F7285", fontSize: 11, fontWeight: "600" },
  tip: {
    marginTop: 18,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: "#E4E2F3",
  },
  tipText: { color: "#6F7285", fontSize: 11, lineHeight: 17 },
  emptyState: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: { color: "#20243D", fontSize: 18, fontWeight: "900" },
  emptyText: { marginTop: 8, color: "#989BAD", fontSize: 12 },
});
