import AsyncStorage from "@react-native-async-storage/async-storage";

const PROGRESS_STORAGE_KEY = "@doolingo-persian/progress";

export type AppProgress = {
  xp: number;
  completedLessons: number;
};

const DEFAULT_PROGRESS: AppProgress = {
  xp: 0,
  completedLessons: 0,
};

function isValidProgress(value: unknown): value is AppProgress {
  if (typeof value !== "object" || value === null) return false;

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.xp === "number" &&
    Number.isFinite(candidate.xp) &&
    candidate.xp >= 0 &&
    typeof candidate.completedLessons === "number" &&
    Number.isInteger(candidate.completedLessons) &&
    candidate.completedLessons >= 0
  );
}

export async function loadProgress(): Promise<AppProgress> {
  const storedValue = await AsyncStorage.getItem(PROGRESS_STORAGE_KEY);

  if (storedValue === null) {
    return DEFAULT_PROGRESS;
  }

  try {
    const parsed: unknown = JSON.parse(storedValue);
    return isValidProgress(parsed) ? parsed : DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export async function saveProgress(progress: AppProgress): Promise<void> {
  await AsyncStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
}
