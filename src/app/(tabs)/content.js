import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAuth } from "../../context/AuthContext";
import { GENERATED_LESSONS_STORAGE_KEY as STORAGE_KEY, subjects } from "../../data";
import { supabase } from "../../services/supabase";

const API_URL = "https://my-ai-teacher-xi.vercel.app";
const STEP_COUNT = 5;
const DESCRIPTION_DISPLAY_LIMIT = 15;
const tabs = ["둘러보기", "만들기"];

function formatDescription(description) {
  const characters = [...description];
  if (characters.length <= DESCRIPTION_DISPLAY_LIMIT) return description;

  return `${characters.slice(0, DESCRIPTION_DISPLAY_LIMIT).join("").trimEnd()}...`;
}

async function loadSharedSteps(contentId) {
  const { data, error } = await supabase
    .from("shared_contents")
    .select("steps")
    .eq("id", contentId)
    .single();

  if (error) throw error;

  const { steps } = data;
  if (!Array.isArray(steps) || !steps.length || !steps.every((step) =>
    typeof step?.title === "string" &&
    Array.isArray(step.turns) &&
    step.turns.every((turn) => typeof turn?.text === "string") &&
    Array.isArray(step.quizzes) &&
    step.quizzes.every((quiz) =>
      typeof quiz?.question === "string" &&
      typeof quiz.hint === "string" &&
      typeof quiz.explanation === "string" &&
      Array.isArray(quiz.options) &&
      quiz.options.every((option) => typeof option === "string"),
    ),
  )) {
    throw new Error("수업 내용의 형식이 올바르지 않아요.");
  }
  return steps;
}

export default function ContentScreen() {
  const { user, isReady: isAuthReady } = useAuth();
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [subject, setSubject] = useState(null);
  const [topic, setTopic] = useState("");
  const [lesson, setLesson] = useState(null);
  const [savedLessons, setSavedLessons] = useState([]);
  const [areSavedLessonsReady, setAreSavedLessonsReady] = useState(false);
  const [error, setError] = useState("");
  const [generatingStep, setGeneratingStep] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);
  const [sharingLessonId, setSharingLessonId] = useState(null);
  const [sharedContents, setSharedContents] = useState([]);
  const [preview, setPreview] = useState(null);
  const [storeActionId, setStoreActionId] = useState(null);
  const [selectedStoreSubjectId, setSelectedStoreSubjectId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isStoreLoading, setIsStoreLoading] = useState(true);
  const [storeError, setStoreError] = useState("");
  const isLoading = generatingStep > 0;
  const isBusy = isLoading || isUpdating || sharingLessonId !== null || storeActionId !== null;

  const visibleSharedContents = sharedContents.filter((item) => {
    const matchesSubject =
      selectedStoreSubjectId === null || item.subject_id === selectedStoreSubjectId;
    const query = searchQuery.trim().toLocaleLowerCase("ko-KR");
    const matchesSearch =
      !query ||
      [item.topic_title, item.description, item.uploader_name].some((value) =>
        value.toLocaleLowerCase("ko-KR").includes(query),
      );

    return matchesSubject && matchesSearch;
  });

  useEffect(() => {
    async function loadSavedLessons() {
      try {
        const storedValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedValue) {
          const parsedLessons = JSON.parse(storedValue);
          if (!Array.isArray(parsedLessons)) throw new Error("잘못된 저장 형식");
          setSavedLessons(parsedLessons);
        }
        setAreSavedLessonsReady(true);
      } catch {
        setError("저장한 콘텐츠를 불러오지 못했어요.");
      }
    }

    loadSavedLessons();
  }, []);

  useEffect(() => {
    if (activeTab !== tabs[0]) return;

    let canUpdateStore = true;

    async function loadSharedContents() {
      setIsStoreLoading(true);
      const { data, error: loadError } = await supabase
        .from("shared_contents")
        .select("id, owner_id, uploader_name, subject_id, topic_title, description")
        .order("created_at", { ascending: false })
        .limit(50);

      if (!canUpdateStore) return;

      if (loadError) {
        setStoreError("공유 콘텐츠를 불러오지 못했어요.");
      } else {
        setSharedContents(data ?? []);
        setStoreError("");
      }
      setIsStoreLoading(false);
    }

    loadSharedContents();
    return () => {
      canUpdateStore = false;
    };
  }, [activeTab]);

  async function handlePreview(item) {
    if (isBusy) return;
    if (preview?.id === item.id) {
      setPreview(null);
      return;
    }

    setStoreActionId(item.id);
    try {
      const steps = await loadSharedSteps(item.id);
      setPreview({ id: item.id, steps });
    } catch {
      Alert.alert("미리보기 실패", "수업 내용을 불러오지 못했어요.");
    } finally {
      setStoreActionId(null);
    }
  }

  async function handleSaveSharedContent(item, itemSubject) {
    if (isBusy || !isAuthReady || !itemSubject) return;
    if (!areSavedLessonsReady) {
      Alert.alert("저장 실패", "기존 콘텐츠를 읽을 수 없어 저장하지 못했어요.");
      return;
    }
    if (!user) {
      Alert.alert("로그인이 필요해요", "로그인하면 다른 사용자의 콘텐츠를 저장할 수 있어요.", [
        { text: "취소", style: "cancel" },
        { text: "로그인", onPress: () => router.push("/auth") },
      ]);
      return;
    }
    if (item.owner_id === user.id) return;
    if (savedLessons.some((saved) => saved.sharedContentId === item.id)) return;

    setStoreActionId(item.id);
    try {
      const steps = preview?.id === item.id ? preview.steps : await loadSharedSteps(item.id);
      const savedContent = {
        id: item.id,
        sharedContentId: item.id,
        subjectTitle: itemSubject.title,
        topicTitle: item.topic_title,
        description: item.description,
        steps,
        addedToTopics: true,
      };
      const nextLessons = [savedContent, ...savedLessons];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextLessons));
      setSavedLessons(nextLessons);
    } catch {
      Alert.alert("저장 실패", "콘텐츠를 기기에 저장하지 못했어요.");
    } finally {
      setStoreActionId(null);
    }
  }

  function handleSubjectSelect(item) {
    setSubject(item);
    setTopic("");
    setError("");
  }

  async function handleGenerate() {
    if (!subject || !topic.trim() || isBusy) return;

    setLesson(null);
    setError("");
    const subjectTitle = subject.title;
    const topicTitle = topic.trim();
    const steps = [];
    let description = "";

    try {
      for (let stepNumber = 1; stepNumber <= STEP_COUNT; stepNumber += 1) {
        setGeneratingStep(stepNumber);
        const response = await fetch(`${API_URL}/api/content-generate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subjectTitle,
            topicTitle,
            stepNumber,
            previousSteps: steps,
          }),
        });
        const data = await response.json();
        if (!response.ok || !Array.isArray(data?.steps) || data.steps.length !== 1) {
          setError(data?.error ?? "학습 콘텐츠를 받지 못했어요.");
          return;
        }
        if (stepNumber === 1) {
          description = data.description ?? "";
        }
        steps.push(data.steps[0]);
      }
      const generatedLesson = {
        id: String(Date.now()),
        subjectTitle,
        topicTitle,
        description,
        steps,
      };
      setLesson(generatedLesson);

      try {
        const nextLessons = [generatedLesson, ...savedLessons];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextLessons));
        setSavedLessons(nextLessons);
      } catch {
        setError("콘텐츠는 생성했지만 저장하지 못했어요.");
      }
    } catch {
      setError("API 응답을 불러오지 못했어요.");
    } finally {
      setGeneratingStep(0);
    }
  }

  async function handleAddTopic(lessonId) {
    if (isBusy) return;
    const savedLesson = savedLessons.find((item) => item.id === lessonId);
    if (!savedLesson) return;

    const lessonSubject = subjects.find((item) => item.title === savedLesson.subjectTitle);
    if (!lessonSubject) return;

    if (!savedLesson.addedToTopics) {
      setIsUpdating(true);
      try {
        const nextLessons = savedLessons.map((item) =>
          item.id === lessonId ? { ...item, addedToTopics: true } : item,
        );
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextLessons));
        setSavedLessons(nextLessons);
        setError("");
      } catch {
        setError("토픽 목록에 추가하지 못했어요.");
        return;
      } finally {
        setIsUpdating(false);
      }
    }
    router.push(`/subject/${lessonSubject.id}`);
  }

  async function handleDelete(lessonId) {
    if (isBusy) return;

    setIsUpdating(true);
    try {
      const nextLessons = savedLessons.filter((item) => item.id !== lessonId);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextLessons));
      setSavedLessons(nextLessons);
      setLesson((currentLesson) =>
        currentLesson?.id === lessonId ? null : currentLesson,
      );
      setError("");
    } catch {
      setError("콘텐츠를 삭제하지 못했어요.");
    } finally {
      setIsUpdating(false);
    }
  }

  function confirmDelete(lessonId) {
    Alert.alert(
      "콘텐츠를 삭제할까요?",
      "삭제한 콘텐츠는 되돌릴 수 없어요.",
      [
        { text: "취소", style: "cancel" },
        { text: "삭제", style: "destructive", onPress: () => handleDelete(lessonId) },
      ],
    );
  }

  async function handleShare(lessonId) {
    if (isBusy) return;

    if (!user) {
      Alert.alert("로그인이 필요해요", "로그인한 사용자만 콘텐츠를 공유할 수 있어요.", [
        { text: "취소", style: "cancel" },
        { text: "로그인", onPress: () => router.push("/auth") },
      ]);
      return;
    }

    const savedLesson = savedLessons.find((item) => item.id === lessonId);
    const lessonSubject = subjects.find(
      (item) => item.title === savedLesson?.subjectTitle,
    );
    if (!savedLesson || savedLesson.isShared || savedLesson.sharedContentId || !lessonSubject) return;

    setSharingLessonId(lessonId);
    const uploaderName =
      user.user_metadata?.display_name || user.email?.split("@")[0] || "사용자";
    try {
      const { error: shareError } = await supabase.from("shared_contents").insert({
        owner_id: user.id,
        uploader_name: uploaderName,
        subject_id: lessonSubject.id,
        topic_title: savedLesson.topicTitle,
        description: savedLesson.description ?? "",
        steps: savedLesson.steps,
      });
      if (shareError) throw shareError;

      const nextLessons = savedLessons.map((item) =>
        item.id === lessonId ? { ...item, isShared: true } : item,
      );
      setSavedLessons(nextLessons);
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextLessons));
      } catch {
        setError("공유는 완료했지만 이 기기에 공유 상태를 저장하지 못했어요.");
        return;
      }
      setError("");
      Alert.alert("공유 완료", "학습 콘텐츠를 공유했어요.");
    } catch {
      setError("콘텐츠를 공유하지 못했어요.");
    } finally {
      setSharingLessonId(null);
    }
  }

  let storeMessage = null;
  if (isStoreLoading) {
    storeMessage = "공유 콘텐츠를 불러오는 중이에요.";
  } else if (storeError) {
    storeMessage = storeError;
  } else if (visibleSharedContents.length === 0) {
    if (searchQuery.trim() || selectedStoreSubjectId) {
      storeMessage = "조건에 맞는 콘텐츠가 없어요.";
    } else {
      storeMessage = "아직 공유된 콘텐츠가 없어요.";
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {tabs.map((tab) => {
          const selected = activeTab === tab;

          return (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, selected && styles.selectedTab]}
            >
              <Text style={[styles.tabLabel, selected && styles.selectedLabel]}>
                {tab}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {activeTab === tabs[0] ? (
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.storeTitle}>학습 콘텐츠 스토어</Text>
          <TextInput
            placeholder="제목, 설명, 작성자 검색"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          <View style={styles.chips}>
            {[{ id: null, title: "전체" }, ...subjects].map((item) => {
              const selected = selectedStoreSubjectId === item.id;
              return (
                <Pressable
                  key={item.id ?? "all"}
                  onPress={() => setSelectedStoreSubjectId(item.id)}
                  style={[styles.chip, selected && styles.selectedChip]}
                >
                  <Text
                    style={[
                      styles.chipLabel,
                      selected && styles.selectedChipLabel,
                    ]}
                  >
                    {item.title}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {storeMessage && (
            <View style={styles.guideCard}>
              <Text style={isStoreLoading ? styles.guideText : styles.sectionTitle}>
                {storeMessage}
              </Text>
            </View>
          )}

          {!storeMessage && (
            <View style={styles.storeList}>
              {visibleSharedContents.map((item) => {
                const itemSubject = subjects.find(
                  (subjectItem) => subjectItem.id === item.subject_id,
                );
                const isMine = item.owner_id === user?.id;
                const isSaved = savedLessons.some((saved) => saved.sharedContentId === item.id);
                const isPreviewOpen = preview?.id === item.id;
                const saveDisabled = isBusy || !isAuthReady || !itemSubject || isSaved;

                return (
                  <View key={item.id} style={styles.storeCard}>
                    <View style={styles.storeCardRow}>
                      <View
                        style={[
                          styles.storeCover,
                          { backgroundColor: itemSubject?.accent ?? "#F5F3FF" },
                        ]}
                      >
                        <Text style={styles.storeCoverIcon}>{itemSubject?.icon ?? "📖"}</Text>
                        <Text style={styles.storeCoverLabel}>
                          {itemSubject?.title ?? "기타"}
                        </Text>
                      </View>
                      <View style={styles.storeCardBody}>
                        <View style={styles.storeCardHeader}>
                          <View style={styles.storeCardDetails}>
                            <Text numberOfLines={1} style={styles.storeCardTitle}>
                              {item.topic_title}
                            </Text>
                            <Text numberOfLines={1} style={styles.storeAuthor}>
                              만든 사람 · {item.uploader_name}
                            </Text>
                          </View>
                          <View style={styles.storeActions}>
                            <Pressable
                              disabled={isBusy}
                              onPress={() => handlePreview(item)}
                              style={[styles.savedAction, styles.shareButton, isBusy && styles.disabled]}
                            >
                              <Text style={styles.shareButtonLabel}>
                              {isPreviewOpen ? "닫기" : "미리보기"}
                              </Text>
                            </Pressable>
                            {!isMine && (
                              <Pressable
                                disabled={saveDisabled}
                                onPress={() => handleSaveSharedContent(item, itemSubject)}
                                style={[styles.savedAction, styles.studyButton, saveDisabled && styles.disabled]}
                              >
                                <Text style={styles.buttonLabel}>{isSaved ? "저장됨" : "저장"}</Text>
                              </Pressable>
                            )}
                          </View>
                        </View>
                        {Boolean(item.description) && (
                          <Text numberOfLines={2} style={styles.storeDescription}>
                            {item.description}
                          </Text>
                        )}
                      </View>
                    </View>
                    {storeActionId === item.id && (
                      <Text style={styles.guideText}>처리 중…</Text>
                    )}
                    {isPreviewOpen && (
                      <View style={styles.storePreview}>
                        <Text style={styles.sectionTitle}>수업 구성</Text>
                        {preview.steps.map((step, index) => (
                          <Text key={index} style={styles.guideText}>
                            {index + 1}. {step.title}
                          </Text>
                        ))}
                        <Text numberOfLines={3} style={styles.guideText}>
                          {preview.steps[0].turns[0]?.text}
                        </Text>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          )}
        </ScrollView>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.introCard}>
            <Text style={styles.introTitle}>AI 학습 콘텐츠 만들기</Text>
            <Text style={styles.guideText}>
              과목을 고르고 배우고 싶은 토픽을 입력해요.
            </Text>
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>과목 선택</Text>
            <View style={styles.chips}>
              {subjects.map((item) => {
                const selected = subject === item;
                return (
                  <Pressable
                    key={item.id}
                    disabled={isLoading}
                    onPress={() => handleSubjectSelect(item)}
                    style={[styles.chip, selected && styles.selectedChip]}
                  >
                    <Text
                      style={[
                        styles.chipLabel,
                        selected && styles.selectedChipLabel,
                      ]}
                    >
                      {item.title}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
          {subject ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>토픽 입력</Text>
              <View style={styles.inputRow}>
                <TextInput
                  key={subject.id}
                  placeholder="배우고 싶은 토픽을 입력하세요"
                  placeholderTextColor="#989BAD"
                  returnKeyType="done"
                  editable={!isLoading}
                  style={styles.input}
                  value={topic}
                  onChangeText={setTopic}
                />
                <Pressable
                  disabled={!topic.trim() || isLoading}
                  onPress={handleGenerate}
                  style={[
                    styles.button,
                    (!topic.trim() || isLoading) && styles.disabled,
                  ]}
                >
                  <Text style={styles.buttonLabel}>
                    {isLoading ? "생성 중" : "생성"}
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View style={styles.guideCard}>
              <Text style={styles.guideText}>
                과목을 선택하면 토픽을 입력할 수 있어요.
              </Text>
            </View>
          )}
          {error ? (
            <View style={styles.responseCard}>
              <Text style={styles.responseText}>{error}</Text>
            </View>
          ) : null}
          {isLoading ? (
            <View style={styles.generatingCard}>
              <ActivityIndicator color="#6B5DE7" />
              <Text style={styles.responseText}>
                {generatingStep}/{STEP_COUNT}단계 생성 중
              </Text>
            </View>
          ) : lesson ? (
            <View style={styles.createdCard}>
              <Text style={styles.createdTag}>생성 완료</Text>
              <Text style={styles.createdTitle}>{lesson.topicTitle}</Text>
              {lesson.description ? (
                <Text style={styles.guideText}>{lesson.description}</Text>
              ) : null}
              <Text style={styles.responseText}>
                {lesson.subjectTitle} · {lesson.steps.length}단계 · 퀴즈 포함
              </Text>
              <Pressable onPress={() => handleAddTopic(lesson.id)} style={styles.button}>
                <Text style={styles.buttonLabel}>학습하기</Text>
              </Pressable>
            </View>
          ) : null}

          <View style={styles.savedSection}>
            <View style={styles.savedHeading}>
              <Text style={styles.introTitle}>나만의 콘텐츠</Text>
              <Text style={styles.savedCount}>{savedLessons.length}개</Text>
            </View>

            {savedLessons.length === 0 ? (
              <View style={styles.guideCard}>
                <Text style={styles.guideText}>
                  만들거나 스토어에서 저장한 콘텐츠가 여기에 표시돼요.
                </Text>
              </View>
            ) : (
              savedLessons.map((savedLesson) => (
                <View key={savedLesson.id} style={styles.savedCard}>
                  <View style={styles.savedDetails}>
                    <Text numberOfLines={1} style={styles.sectionTitle}>
                      {savedLesson.topicTitle}
                    </Text>
                    <Text numberOfLines={1} style={styles.guideText}>
                      {savedLesson.description
                        ? `${formatDescription(savedLesson.description)} · `
                        : ""}
                      {savedLesson.subjectTitle}
                    </Text>
                  </View>
                  <Pressable
                    disabled={isBusy}
                    onPress={() => handleAddTopic(savedLesson.id)}
                    style={[styles.savedAction, styles.studyButton, isBusy && styles.disabled]}
                  >
                    <Text style={styles.buttonLabel}>학습</Text>
                  </Pressable>
                  {!savedLesson.sharedContentId && (
                    <Pressable
                      disabled={isBusy || savedLesson.isShared}
                      onPress={() => handleShare(savedLesson.id)}
                      style={[
                        styles.savedAction,
                        styles.shareButton,
                        (isBusy || savedLesson.isShared) && styles.disabled,
                      ]}
                    >
                      <Text style={styles.shareButtonLabel}>
                        {savedLesson.isShared ? "공유됨" : sharingLessonId === savedLesson.id ? "공유 중" : "공유"}
                      </Text>
                    </Pressable>
                  )}
                  <Pressable
                    disabled={isBusy}
                    onPress={() => confirmDelete(savedLesson.id)}
                    style={[styles.savedAction, styles.deleteButton, isBusy && styles.disabled]}
                  >
                    <Text style={styles.deleteButtonLabel}>삭제</Text>
                  </Pressable>
                </View>
              ))
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabs: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 18,
    padding: 4,
    borderRadius: 14,
    backgroundColor: "#F5F3FF",
  },
  tab: {
    flex: 1,
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedTab: { backgroundColor: "#FFFFFF", borderRadius: 11 },
  tabLabel: { color: "#989BAD", fontSize: 12, fontWeight: "800" },
  selectedLabel: { color: "#6B5DE7" },
  storeTitle: {
    color: "#20243D",
    fontSize: 22,
    fontWeight: "900",
  },
  searchInput: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#EAE9F2",
    borderRadius: 12,
    backgroundColor: "#F8F7FC",
    color: "#20243D",
    fontSize: 12,
  },
  storeList: { gap: 10 },
  storeCard: {
    padding: 8,
    borderWidth: 1,
    borderColor: "#EAE9F2",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  storeCardRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  storeCover: {
    width: 64,
    minHeight: 70,
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
    borderRadius: 13,
  },
  storeCoverIcon: { fontSize: 24 },
  storeCoverLabel: {
    marginTop: 4,
    color: "#7B8096",
    fontSize: 9,
    fontWeight: "900",
  },
  storeCardBody: { flex: 1, minWidth: 0 },
  storeCardHeader: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  storeCardDetails: { flex: 1, minWidth: 0 },
  storeCardTitle: {
    color: "#20243D",
    fontSize: 14,
    fontWeight: "900",
  },
  storeAuthor: { marginTop: 4, color: "#7B8096", fontSize: 9, fontWeight: "700" },
  storeDescription: { marginTop: 5, color: "#989BAD", fontSize: 9, lineHeight: 14 },
  storeActions: { flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", gap: 6 },
  storePreview: { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderColor: "#EAE9F2", gap: 3 },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    gap: 16,
  },
  introCard: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 7,
    borderRadius: 18,
    backgroundColor: "#EFECFF",
  },
  introTitle: { color: "#20243D", fontSize: 17, fontWeight: "900" },
  guideText: { color: "#7B8096", fontSize: 11, lineHeight: 18 },
  guideCard: {
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    borderColor: "#EAE9F2",
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
  },
  section: { gap: 10 },
  sectionTitle: { color: "#20243D", fontSize: 14, fontWeight: "900" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#EAE9F2",
    backgroundColor: "#FFFFFF",
  },
  selectedChip: { backgroundColor: "#6B5DE7", borderColor: "#6B5DE7" },
  chipLabel: { color: "#7B8096", fontSize: 11, fontWeight: "800" },
  selectedChipLabel: { color: "#FFFFFF" },
  inputRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  input: {
    flex: 1,
    minHeight: 40,
    paddingHorizontal: 9,
    paddingVertical: 6,
    backgroundColor: "#FFFFFF",
    borderColor: "#EAE9F2",
    borderWidth: 1,
    borderRadius: 12,
    color: "#20243D",
    fontSize: 11,
  },
  button: {
    minHeight: 40,
    paddingHorizontal: 16,
    paddingVertical: 9,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#6B5DE7",
  },
  disabled: { opacity: 0.65 },
  buttonLabel: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
    textAlign: "center",
  },
  responseCard: {
    gap: 10,
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
  },
  responseText: { color: "#20243D", fontSize: 12, lineHeight: 18 },
  generatingCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#F5F3FF",
    borderRadius: 15,
    padding: 15,
  },
  createdCard: {
    gap: 9,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#A8DCC7",
    backgroundColor: "#EAF8F1",
  },
  createdTag: { color: "#267354", fontSize: 11, fontWeight: "900" },
  createdTitle: { color: "#20243D", fontSize: 18, fontWeight: "900" },
  savedSection: { gap: 12, marginTop: 8 },
  savedHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  savedCount: { color: "#6B5DE7", fontSize: 12, fontWeight: "900" },
  savedCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#EAE9F2",
    backgroundColor: "#FFFFFF",
  },
  savedDetails: { flex: 1, minWidth: 0, gap: 2 },
  savedAction: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: 1,
  },
  studyButton: {
    borderColor: "#6B5DE7",
    backgroundColor: "#6B5DE7",
  },
  shareButton: {
    borderColor: "#A8DCC7",
    backgroundColor: "#EAF8F1",
  },
  shareButtonLabel: { color: "#267354", fontSize: 11, fontWeight: "900" },
  deleteButton: {
    borderColor: "#F2B8BE",
    backgroundColor: "#FFF5F6",
  },
  deleteButtonLabel: { color: "#B42332", fontSize: 11, fontWeight: "900" },
});
