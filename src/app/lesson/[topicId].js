import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLearningProgress } from "../../context/LearningProgressContext";
import {
  GENERATED_LESSONS_STORAGE_KEY,
  getLessonByTopicId,
  getNextTopic,
  getTopic,
  subjects,
} from "../../data";

const TEACHER_TURN_DELAY = 650;

export default function LessonScreen() {
  const { topicId } = useLocalSearchParams();
  const [loadedContent, setLoadedContent] = useState(null);
  const isGenerated = typeof topicId === "string" && topicId.startsWith("ai-");
  const isLoadingContent = isGenerated && loadedContent?.topicId !== topicId;
  const content = loadedContent?.topicId === topicId ? loadedContent?.lesson : null;
  const subject = content && subjects.find(({ title }) => title === content.subjectTitle);
  const topic = subject
    ? {
        id: topicId,
        subjectId: subject.id,
        title: content.topicTitle,
        description: content.description,
      }
    : getTopic(topicId);
  const lesson = content?.steps ?? getLessonByTopicId(topicId);
  const nextTopic = getNextTopic(topicId);
  const scrollRef = useRef(null);
  const { isReady, progressByTopic, saveLessonState, completeTopic } =
    useLearningProgress();
  const topicKey = topic?.id;
  const savedProgress = progressByTopic[topicKey];
  const [restoredTopicId, setRestoredTopicId] = useState(null);
  const [wasCompleted, setWasCompleted] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [revealedTurnCount, setRevealedTurnCount] = useState(1);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState();
  const [firstAttemptResults, setFirstAttemptResults] = useState({});

  const isRestored = restoredTopicId === topicKey;
  const currentStep = lesson[currentStepIndex];
  const currentQuiz = currentStep?.quizzes[currentQuizIndex];
  const nextTurn = currentStep?.turns[revealedTurnCount];
  const isLastQuiz = currentQuizIndex === currentStep?.quizzes.length - 1;
  const isLastStep = currentStepIndex === lesson.length - 1;
  const isCorrect = selectedOptionIndex === currentQuiz?.correctIndex;
  const progress = lesson.length
    ? ((currentStepIndex + 1) / lesson.length) * 100
    : 0;

  useEffect(() => {
    if (!isGenerated) return;
    let active = true;

    AsyncStorage.getItem(GENERATED_LESSONS_STORAGE_KEY)
      .then((stored) =>
        JSON.parse(stored ?? "[]").find(
          (item) => item.addedToTopics && `ai-${item.id}` === topicId,
        ),
      )
      .catch(() => null)
      .then((lesson) => {
        if (active) setLoadedContent({ topicId, lesson });
      });

    return () => {
      active = false;
    };
  }, [isGenerated, topicId]);

  useEffect(() => {
    if (!isReady || !topicKey || !lesson.length || isRestored) return;

    const completed = savedProgress?.status === "completed";
    const stepIndex = completed
      ? 0
      : Math.min(savedProgress?.currentStepIndex ?? 0, lesson.length - 1);
    const session = completed
      ? undefined
      : savedProgress?.sessions?.[stepIndex];

    setWasCompleted(completed);
    setCurrentStepIndex(stepIndex);
    setRevealedTurnCount(session?.revealedTurnCount ?? 1);
    setQuizStarted(session?.quizStarted ?? false);
    setCurrentQuizIndex(session?.currentQuizIndex ?? 0);
    setSelectedOptionIndex(session?.selectedOptionIndex);
    setFirstAttemptResults(session?.firstAttemptResults ?? {});
    setRestoredTopicId(topicKey);
  }, [isReady, isRestored, lesson.length, savedProgress, topicKey]);

  useEffect(() => {
    if (!isRestored) return;
    if (
      wasCompleted &&
      currentStepIndex === 0 &&
      revealedTurnCount === 1 &&
      !quizStarted
    ) {
      return;
    }

    saveLessonState(String(topicKey), currentStepIndex, {
      currentQuizIndex,
      firstAttemptResults,
      quizStarted,
      revealedTurnCount,
      selectedOptionIndex,
    });
  }, [
    currentQuizIndex,
    currentStepIndex,
    firstAttemptResults,
    isRestored,
    quizStarted,
    revealedTurnCount,
    saveLessonState,
    selectedOptionIndex,
    topicKey,
    wasCompleted,
  ]);

  useEffect(() => {
    if (!isRestored || quizStarted || !nextTurn || nextTurn.role !== "teacher")
      return;

    const timer = setTimeout(() => {
      setRevealedTurnCount((count) => count + 1);
    }, TEACHER_TURN_DELAY);

    return () => clearTimeout(timer);
  }, [isRestored, nextTurn, quizStarted]);

  if (!isReady || isLoadingContent || (topic && lesson.length > 0 && !isRestored)) {
    return (
      <SafeAreaView edges={["left", "right", "bottom"]} style={styles.safeArea}>
        <View style={styles.emptyState}>
          <ActivityIndicator color="#6B5DE7" />
          <Text style={styles.loadingText}>학습 기록을 불러오고 있어요</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!topic || !currentStep) {
    return (
      <SafeAreaView edges={["left", "right", "bottom"]} style={styles.safeArea}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>레슨을 찾을 수 없어요</Text>
          <Text style={styles.emptyText}>
            토픽 목록에서 다시 선택해 주세요.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  function showNextStep() {
    setCurrentStepIndex((index) => index + 1);
    setRevealedTurnCount(1);
    setQuizStarted(false);
    setCurrentQuizIndex(0);
    setSelectedOptionIndex(undefined);
    setFirstAttemptResults({});
  }

  function selectOption(index) {
    setSelectedOptionIndex(index);
    setFirstAttemptResults((results) => {
      if (results[currentQuizIndex] !== undefined) return results;
      return {
        ...results,
        [currentQuizIndex]: index === currentQuiz.correctIndex,
      };
    });
  }

  function finishQuiz() {
    if (!isLastQuiz) {
      setCurrentQuizIndex((index) => index + 1);
      setSelectedOptionIndex(undefined);
      return;
    }

    if (!isLastStep) {
      showNextStep();
      return;
    }

    const savedSessions = savedProgress?.sessions ?? {};
    const currentSession = {
      currentQuizIndex,
      firstAttemptResults,
      quizStarted,
      revealedTurnCount,
      selectedOptionIndex,
    };
    const completedSessions = {
      ...savedSessions,
      [String(currentStepIndex)]: currentSession,
    };
    const totalCount = lesson.reduce(
      (count, step) => count + step.quizzes.length,
      0,
    );
    const correctCount = Object.values(completedSessions).reduce(
      (count, session) =>
        count +
        Object.values(session.firstAttemptResults ?? {}).filter(Boolean).length,
      0,
    );
    const score = Math.round((correctCount / totalCount) * 100);

    completeTopic(String(topicKey), currentStepIndex, {
      correctCount,
      score,
      sessions: completedSessions,
      totalCount,
    });
    if (nextTopic) {
      router.replace(`/lesson/${nextTopic.id}`);
      return;
    }

    router.replace(`/subject/${topic.subjectId}`);
  }

  const visibleTurns = currentStep.turns.slice(0, revealedTurnCount);
  const conversationComplete = revealedTurnCount >= currentStep.turns.length;

  return (
    <>
      <Stack.Screen options={{ title: topic.title }} />
      <SafeAreaView edges={["left", "right", "bottom"]} style={styles.safeArea}>
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <View style={styles.flex}>
              <Text style={styles.progressText}>
                {currentStepIndex + 1}/{lesson.length} · {currentStep.title}
              </Text>
              <Text style={styles.progressGoal}>{topic.description}</Text>
            </View>
            <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          onContentSizeChange={() =>
            scrollRef.current?.scrollToEnd({ animated: true })
          }
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.missionCard}>
            <Text style={styles.missionLabel}>오늘의 학습</Text>
            <Text style={styles.missionTitle}>{topic.title}</Text>
            <Text style={styles.missionText}>
              설명을 대화로 익힌 뒤 퀴즈로 확인해요.
            </Text>
          </View>

          <View style={styles.chatList}>
            {visibleTurns.map((turn, index) =>
              turn.role === "teacher" ? (
                <View key={index} style={styles.teacherRow}>
                  <View style={styles.teacherFace}>
                    <Text>👩‍🏫</Text>
                  </View>
                  <View style={styles.teacherMessage}>
                    <Text style={styles.speaker}>AI 선생님</Text>
                    <Text style={styles.messageText}>{turn.text}</Text>
                  </View>
                </View>
              ) : (
                <View key={index} style={styles.userMessage}>
                  <Text style={styles.userMessageText}>{turn.text}</Text>
                </View>
              ),
            )}
          </View>

          {quizStarted && currentQuiz ? (
            <View style={styles.quizCard}>
              <Text style={styles.quizCount}>
                문제 {currentQuizIndex + 1}/{currentStep.quizzes.length}
              </Text>
              <Text style={styles.quizQuestion}>{currentQuiz.question}</Text>

              <View style={styles.optionList}>
                {currentQuiz.options.map((option, index) => {
                  const selected = selectedOptionIndex === index;
                  const correct =
                    selected && index === currentQuiz.correctIndex;
                  const wrong = selected && index !== currentQuiz.correctIndex;

                  return (
                    <Pressable
                      key={`${index}-${option}`}
                      onPress={() => selectOption(index)}
                      style={({ pressed }) => [
                        styles.option,
                        selected && styles.optionSelected,
                        correct && styles.optionCorrect,
                        wrong && styles.optionWrong,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Text style={styles.optionLetter}>
                        {String.fromCharCode(65 + index)}
                      </Text>
                      <Text style={styles.optionText}>{option}</Text>
                    </Pressable>
                  );
                })}
              </View>

              {selectedOptionIndex !== undefined ? (
                <View
                  style={[
                    styles.feedback,
                    isCorrect ? styles.correctFeedback : styles.wrongFeedback,
                  ]}
                >
                  <Text style={styles.feedbackTitle}>
                    {isCorrect ? "정답이에요!" : "다시 생각해 볼까요?"}
                  </Text>
                  <Text style={styles.feedbackText}>
                    {isCorrect ? currentQuiz.explanation : currentQuiz.hint}
                  </Text>
                </View>
              ) : null}
            </View>
          ) : null}
        </ScrollView>

        <View style={styles.actionArea}>
          {!quizStarted && nextTurn?.role === "user" ? (
            <Pressable
              onPress={() => setRevealedTurnCount((count) => count + 1)}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>{nextTurn.text}</Text>
            </Pressable>
          ) : null}

          {!quizStarted && nextTurn?.role === "teacher" ? (
            <View style={styles.waitingBox}>
              <Text style={styles.waitingText}>
                선생님이 설명을 이어가고 있어요…
              </Text>
            </View>
          ) : null}

          {!quizStarted && conversationComplete ? (
            <Pressable
              onPress={() => setQuizStarted(true)}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>퀴즈 풀기 →</Text>
            </Pressable>
          ) : null}

          {quizStarted && selectedOptionIndex !== undefined && !isCorrect ? (
            <Pressable
              onPress={() => setSelectedOptionIndex(undefined)}
              style={({ pressed }) => [
                styles.secondaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.secondaryButtonText}>다시 풀기</Text>
            </Pressable>
          ) : null}

          {quizStarted && isCorrect ? (
            <Pressable
              onPress={finishQuiz}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>
                {isLastQuiz
                  ? isLastStep
                    ? nextTopic
                      ? `다음 토픽 · ${nextTopic.title} →`
                      : "학습 완료"
                    : "다음 단계 →"
                  : "다음 문제 →"}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#ECECF3" },
  flex: { flex: 1 },
  progressSection: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E4E3EB",
  },
  progressHeader: { flexDirection: "row", alignItems: "center", gap: 12 },
  progressText: { color: "#20243D", fontSize: 13, fontWeight: "900" },
  progressGoal: { marginTop: 4, color: "#989BAD", fontSize: 10 },
  progressPercent: { color: "#6B5DE7", fontSize: 12, fontWeight: "900" },
  progressTrack: {
    height: 7,
    marginTop: 12,
    overflow: "hidden",
    borderRadius: 5,
    backgroundColor: "#E6E4F4",
  },
  progressFill: { height: "100%", borderRadius: 5, backgroundColor: "#6B5DE7" },
  content: { padding: 20, paddingBottom: 30 },
  missionCard: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#E4E2F3",
  },
  missionLabel: { color: "#6B5DE7", fontSize: 10, fontWeight: "900" },
  missionTitle: {
    marginTop: 6,
    color: "#20243D",
    fontSize: 19,
    fontWeight: "900",
  },
  missionText: { marginTop: 7, color: "#6F7285", fontSize: 11, lineHeight: 17 },
  chatList: { marginTop: 18, gap: 14 },
  teacherRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  teacherFace: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  teacherMessage: {
    maxWidth: "82%",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    borderTopLeftRadius: 5,
    backgroundColor: "#FFFFFF",
  },
  speaker: {
    marginBottom: 5,
    color: "#6B5DE7",
    fontSize: 9,
    fontWeight: "900",
  },
  messageText: { color: "#383B50", fontSize: 12, lineHeight: 19 },
  userMessage: {
    maxWidth: "82%",
    alignSelf: "flex-end",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    borderTopRightRadius: 5,
    backgroundColor: "#6B5DE7",
  },
  userMessageText: { color: "#FFFFFF", fontSize: 12, lineHeight: 19 },
  quizCard: {
    marginTop: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E1E0E9",
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },
  quizCount: { color: "#6B5DE7", fontSize: 10, fontWeight: "900" },
  quizQuestion: {
    marginTop: 8,
    color: "#20243D",
    fontSize: 15,
    fontWeight: "900",
    lineHeight: 22,
  },
  optionList: { marginTop: 15, gap: 9 },
  option: {
    minHeight: 52,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#E4E3EB",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  optionSelected: { borderColor: "#6B5DE7", backgroundColor: "#F4F2FF" },
  optionCorrect: { borderColor: "#35A56F", backgroundColor: "#E8F8EC" },
  optionWrong: { borderColor: "#DD6674", backgroundColor: "#FFF0F2" },
  optionLetter: { color: "#6B5DE7", fontSize: 11, fontWeight: "900" },
  optionText: { flex: 1, color: "#4C4F63", fontSize: 11, lineHeight: 17 },
  feedback: { marginTop: 14, padding: 13, borderRadius: 13 },
  correctFeedback: { backgroundColor: "#E8F8EC" },
  wrongFeedback: { backgroundColor: "#FFF0F2" },
  feedbackTitle: { color: "#20243D", fontSize: 11, fontWeight: "900" },
  feedbackText: {
    marginTop: 5,
    color: "#6F7285",
    fontSize: 10,
    lineHeight: 16,
  },
  actionArea: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: "#E1E0E9",
    backgroundColor: "#FFFFFF",
  },
  primaryButton: {
    minHeight: 50,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6B5DE7",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
    textAlign: "center",
  },
  secondaryButton: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: "#6B5DE7",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  secondaryButtonText: { color: "#6B5DE7", fontSize: 12, fontWeight: "900" },
  waitingBox: { minHeight: 50, alignItems: "center", justifyContent: "center" },
  waitingText: { color: "#989BAD", fontSize: 11, fontWeight: "700" },
  pressed: { opacity: 0.72 },
  emptyState: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: { color: "#20243D", fontSize: 18, fontWeight: "900" },
  emptyText: { marginTop: 8, color: "#989BAD", fontSize: 12 },
  loadingText: { marginTop: 12, color: "#989BAD", fontSize: 12 },
});
