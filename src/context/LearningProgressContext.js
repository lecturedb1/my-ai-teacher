import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const STORAGE_KEY = "@my-ai-teacher/learning-progress";

const LearningProgressContext = createContext(null);

export function LearningProgressProvider({ children }) {
  const [progressByTopic, setProgressByTopic] = useState({});
  const [isReady, setIsReady] = useState(false);
  const persistenceQueue = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;

    async function restoreProgress() {
      try {
        const storedValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (active && storedValue) {
          setProgressByTopic(JSON.parse(storedValue));
        }
      } catch {
        // 저장값이 손상되어도 새 학습은 시작할 수 있어요.
      } finally {
        if (active) setIsReady(true);
      }
    }

    restoreProgress();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isReady) return;

    persistenceQueue.current = persistenceQueue.current
      .then(() =>
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progressByTopic)),
      )
      .catch(() => undefined);
  }, [isReady, progressByTopic]);

  const updateProgress = useCallback(
    (updater) => {
      if (!isReady) return;
      setProgressByTopic(updater);
    },
    [isReady],
  );

  const saveLessonState = useCallback(
    (topicId, stepIndex, session) => {
      updateProgress((current) => {
        const saved = current[topicId];
        const sessions = saved?.status === "completed" ? {} : saved?.sessions;
        return {
          ...current,
          [topicId]: {
            ...saved,
            topicId,
            currentStepIndex: stepIndex,
            sessions: {
              ...sessions,
              [String(stepIndex)]: session,
            },
            status: "in_progress",
            updatedAt: Date.now(),
          },
        };
      });
    },
    [updateProgress],
  );

  const completeTopic = useCallback(
    (topicId, stepIndex, result) => {
      updateProgress((current) => ({
        ...current,
        [topicId]: {
          ...current[topicId],
          ...result,
          completedAt: Date.now(),
          currentStepIndex: stepIndex,
          status: "completed",
          topicId,
          updatedAt: Date.now(),
        },
      }));
    },
    [updateProgress],
  );

  const value = useMemo(
    () => ({
      completeTopic,
      isReady,
      progressByTopic,
      saveLessonState,
    }),
    [completeTopic, isReady, progressByTopic, saveLessonState],
  );

  return (
    <LearningProgressContext.Provider value={value}>
      {children}
    </LearningProgressContext.Provider>
  );
}

export function useLearningProgress() {
  const context = useContext(LearningProgressContext);
  if (!context) {
    throw new Error(
      "useLearningProgress must be used within LearningProgressProvider",
    );
  }
  return context;
}
