import AsyncStorage from "@react-native-async-storage/async-storage";
import { usePathname } from "expo-router";
import { useEffect, useState } from "react";

import { useLearningProgress } from "../context/LearningProgressContext";
import { GENERATED_LESSONS_STORAGE_KEY, getLessonByTopicId, getSubject, getTopic } from "../data";

export function useLearningRecords() {
  const { isReady, progressByTopic } = useLearningProgress();
  const [savedLessons, setSavedLessons] = useState(null);
  const progressRecords = Object.values(progressByTopic);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/" && pathname !== "/history") {
      setSavedLessons(null);
      return;
    }

    let active = true;
    async function loadSavedLessons() {
      try {
        const stored = await AsyncStorage.getItem(GENERATED_LESSONS_STORAGE_KEY);
        const lessons = JSON.parse(stored ?? "[]");
        if (active) setSavedLessons(Array.isArray(lessons) ? lessons : []);
      } catch {
        if (active) setSavedLessons([]);
      }
    }

    loadSavedLessons();
    return () => {
      active = false;
    };
  }, [pathname]);

  const records = [];
  for (const record of progressRecords) {
    const topic = getTopic(record.topicId);
    let title, subjectTitle, stepCount;
    if (topic) {
      title = topic.title;
      subjectTitle = getSubject(topic.subjectId).title;
      stepCount = getLessonByTopicId(topic.id).length;
    } else {
      const lesson = savedLessons?.find(
        (item) => item.addedToTopics && `ai-${item.id}` === record.topicId,
      );
      if (!lesson) continue;
      title = lesson.topicTitle;
      subjectTitle = lesson.subjectTitle;
      stepCount = lesson.steps?.length;
    }
    if (stepCount) records.push({ ...record, title, subjectTitle, stepCount });
  }
  records.sort((a, b) => b.updatedAt - a.updatedAt);
  return { records, isReady: isReady && savedLessons !== null };
}
