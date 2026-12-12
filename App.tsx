import React, { useEffect, useMemo, useState } from "react";
import { QUESTIONS } from "./src/data/a1-unit-01";
import { loadProgress, saveProgress } from "./src/storage/progress";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  Pressable,
  View,
} from "react-native";

type Screen = "home" | "lesson" | "profile";

const COLORS = {
  ink: "#20352B",
  muted: "#718078",
  green: "#58CC7A",
  greenDark: "#269B52",
  greenPale: "#E9F9EE",
  cream: "#FFFDF6",
  card: "#FFFFFF",
  line: "#E8EEE8",
  yellow: "#FFC94A",
  yellowPale: "#FFF5D8",
  coral: "#FF8D75",
  redPale: "#FFF0EC",
};

function AppButton({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
      ]}
    >
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerCopy}>
        <Text style={styles.headerTitle}>{title}</Text>
        <Text style={styles.headerSubtitle}>{subtitle}</Text>
      </View>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>د</Text>
      </View>
    </View>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [xp, setXp] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isProgressLoaded, setIsProgressLoaded] = useState(false);

  const question = QUESTIONS[questionIndex];
  const isCorrect = selectedAnswer === question.answer;
  const progress = useMemo(
    () => ((questionIndex + (selectedAnswer ? 1 : 0)) / QUESTIONS.length) * 100,
    [questionIndex, selectedAnswer]
  );

  useEffect(() => {
    let isActive = true;

    async function restoreProgress() {
      try {
        const savedProgress = await loadProgress();
        if (isActive) {
          setXp(savedProgress.xp);
          setCompletedLessons(savedProgress.completedLessons);
        }
      } catch (error) {
        console.warn("Could not restore learning progress:", error);
      } finally {
        if (isActive) {
          setIsProgressLoaded(true);
        }
      }
    }

    void restoreProgress();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (!isProgressLoaded) return;

    void saveProgress({ xp, completedLessons }).catch((error: unknown) => {
      console.warn("Could not save learning progress:", error);
    });
  }, [isProgressLoaded, xp, completedLessons]);

  function startLesson() {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setCorrectAnswers(0);
    setScreen("lesson");
  }

  function continueLesson() {
    if (!selectedAnswer) return;

    if (questionIndex === QUESTIONS.length - 1) {
      const earnedXp = (correctAnswers + (isCorrect ? 1 : 0)) * 5 + 5;
      setXp((value) => value + earnedXp);
      setCompletedLessons((value) => value + 1);
      setScreen("home");
      setQuestionIndex(0);
      setSelectedAnswer(null);
      setCorrectAnswers(0);
      return;
    }

    if (isCorrect) {
      setCorrectAnswers((value) => value + 1);
    }
    setQuestionIndex((value) => value + 1);
    setSelectedAnswer(null);
  }

  function renderHome() {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Header title="سلام، قهرمان! 👋" subtitle="آماده‌ای امروز انگلیسی تمرین کنیم؟" />

        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.streakCard]}>
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={styles.statValue}>۱ روز</Text>
            <Text style={styles.statLabel}>تداوم یادگیری</Text>
          </View>
          <View style={[styles.statCard, styles.xpCard]}>
            <Text style={styles.statIcon}>⚡</Text>
            <Text style={styles.statValue}>{xp} XP</Text>
            <Text style={styles.statLabel}>امتیاز تو</Text>
          </View>
        </View>

        <View style={styles.dailyCard}>
          <View style={styles.dailyTop}>
            <View style={styles.dailyText}>
              <Text style={styles.eyebrow}>هدف روزانه</Text>
              <Text style={styles.cardTitle}>هر روز کمی بهتر شو</Text>
              <Text style={styles.bodyText}>یک درس کوتاه، یک قدم به انگلیسی روان‌تر.</Text>
            </View>
            <Text style={styles.dailyIllustration}>🌱</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: completedLessons > 0 ? "100%" : "12%" }]} />
          </View>
          <Text style={styles.progressCaption}>{completedLessons} از ۱ درس امروز</Text>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>مسیر یادگیری تو</Text>
          <Text style={styles.levelPill}>سطح A1</Text>
        </View>

        <View style={styles.pathCard}>
          <View style={styles.pathHeader}>
            <View>
              <Text style={styles.pathTitle}>اولین قدم‌ها</Text>
              <Text style={styles.pathSubtitle}>سلام و احوال‌پرسی · واژگان پایه</Text>
            </View>
            <View style={styles.pathIcon}><Text style={styles.pathIconText}>🌍</Text></View>
          </View>
          <View style={styles.lessonNodeRow}>
            <View style={styles.lessonNodeActive}><Text style={styles.lessonNodeText}>۱</Text></View>
            <View style={styles.pathConnector} />
            <View style={styles.lessonNodeLocked}><Text style={styles.lockText}>🔒</Text></View>
            <View style={styles.pathConnector} />
            <View style={styles.lessonNodeLocked}><Text style={styles.lockText}>🔒</Text></View>
          </View>
          <Text style={styles.nodeCaption}>درس اول آماده شروعه!</Text>
          <AppButton label="شروع درس اول  ←" onPress={startLesson} />
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <View style={styles.tipCopy}>
            <Text style={styles.tipTitle}>نکته امروز</Text>
            <Text style={styles.bodyText}>برای یادگیری بهتر، کلمات تازه رو با صدای بلند تکرار کن.</Text>
          </View>
        </View>
      </ScrollView>
    );
  }

  function renderLesson() {
    return (
      <View style={styles.lessonScreen}>
        <View style={styles.lessonTopBar}>
          <Pressable accessibilityRole="button" onPress={() => setScreen("home")} style={styles.closeButton}>
            <Text style={styles.closeText}>×</Text>
          </Pressable>
          <View style={styles.lessonProgressTrack}>
            <View style={[styles.lessonProgressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.questionCount}>{questionIndex + 1}/{QUESTIONS.length}</Text>
        </View>

        <View style={styles.questionArea}>
          <Text style={styles.lessonEyebrow}>واژگان پایه · A1</Text>
          <Text style={styles.questionTitle}>این کلمه یعنی چی؟</Text>
          <View style={styles.wordCard}>
            <Text style={styles.wordEmoji}>🗣️</Text>
            <Text style={styles.wordText}>{question.prompt}</Text>
            <Text style={styles.wordHint}>{question.hint}</Text>
          </View>
          <Text style={styles.chooseLabel}>یک گزینه رو انتخاب کن</Text>
          <View style={styles.optionsList}>
            {question.options.map((option, index) => {
              const chosen = selectedAnswer === option;
              const correctChoice = selectedAnswer !== null && option === question.answer;
              return (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected: chosen }}
                  disabled={selectedAnswer !== null}
                  onPress={() => setSelectedAnswer(option)}
                  style={[
                    styles.optionButton,
                    chosen && (isCorrect ? styles.optionCorrect : styles.optionWrong),
                    correctChoice && styles.optionCorrect,
                  ]}
                >
                  <Text style={styles.optionLetter}>{["الف", "ب", "ج", "د"][index]}</Text>
                  <Text style={styles.optionText}>{option}</Text>
                  <View style={styles.optionRadio}>
                    {chosen || correctChoice ? <View style={styles.optionRadioInner} /> : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        {selectedAnswer !== null ? (
          <View style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
            <Text style={styles.feedbackTitle}>{isCorrect ? "آفرین! پاسخ درسته 🎉" : "اشکالی نداره؛ یاد می‌گیریم 💪"}</Text>
            <Text style={styles.feedbackBody}>
              {isCorrect ? "۵ امتیاز برای این پاسخ درست می‌گیری." : `پاسخ درست: ${question.answer}؛ این سؤال امتیاز ندارد.`}
            </Text>
          </View>
        ) : null}

        <View style={styles.lessonBottom}>
          <AppButton
            label={questionIndex === QUESTIONS.length - 1 ? "پایان درس" : "ادامه"}
            onPress={continueLesson}
            disabled={selectedAnswer === null}
          />
        </View>
      </View>
    );
  }

  function renderProfile() {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header title="پروفایل من" subtitle="پیشرفتت رو اینجا دنبال کن" />
        <View style={styles.profileHero}>
          <View style={styles.profileAvatar}><Text style={styles.profileAvatarText}>د</Text></View>
          <Text style={styles.profileName}>زبان‌آموز</Text>
          <Text style={styles.profileLevel}>شروع مسیر · سطح A1</Text>
        </View>
        <View style={styles.profileStats}>
          <View style={styles.profileStat}><Text style={styles.profileStatValue}>{xp}</Text><Text style={styles.profileStatLabel}>امتیاز XP</Text></View>
          <View style={styles.profileStat}><Text style={styles.profileStatValue}>{completedLessons}</Text><Text style={styles.profileStatLabel}>درس کامل‌شده</Text></View>
        </View>
        <View style={styles.noteCard}>
          <Text style={styles.cardTitle}>پیشرفتت ذخیره می‌شه</Text>
          <Text style={styles.bodyText}>امتیازها و تعداد درس‌های تکمیل‌شده روی همین دستگاه ذخیره می‌شن و بعد از بستن برنامه هم باقی می‌مونن.</Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      {screen === "lesson" ? (
        renderLesson()
      ) : (
        <>
          {screen === "home" ? renderHome() : renderProfile()}
          <View style={styles.tabBar}>
            <Pressable accessibilityRole="button" onPress={() => setScreen("home")} style={styles.tabItem}>
              <Text style={styles.tabIcon}>🏠</Text>
              <Text style={[styles.tabLabel, screen === "home" && styles.tabLabelActive]}>خانه</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => setScreen("home")} style={styles.tabItem}>
              <Text style={styles.tabIcon}>🧭</Text>
              <Text style={styles.tabLabel}>مسیر یادگیری</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => setScreen("profile")} style={styles.tabItem}>
              <Text style={styles.tabIcon}>👤</Text>
              <Text style={[styles.tabLabel, screen === "profile" && styles.tabLabelActive]}>پروفایل</Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.cream },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 },
  header: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 22 },
  headerCopy: { flex: 1, alignItems: "flex-end", marginLeft: 12 },
  headerTitle: { color: COLORS.ink, fontSize: 24, fontWeight: "800", textAlign: "right" },
  headerSubtitle: { color: COLORS.muted, fontSize: 13, marginTop: 5, textAlign: "right" },
  avatar: { width: 48, height: 48, borderRadius: 16, backgroundColor: COLORS.greenPale, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#D4F0DC" },
  avatarText: { color: COLORS.greenDark, fontSize: 23, fontWeight: "900" },
  statsRow: { flexDirection: "row-reverse", gap: 12, marginBottom: 16 },
  statCard: { flex: 1, minHeight: 104, borderRadius: 20, padding: 14, alignItems: "flex-end", justifyContent: "center", borderWidth: 1 },
  streakCard: { backgroundColor: COLORS.yellowPale, borderColor: "#F6E8BC" },
  xpCard: { backgroundColor: COLORS.greenPale, borderColor: "#D5F0DE" },
  statIcon: { fontSize: 20, marginBottom: 3 },
  statValue: { color: COLORS.ink, fontSize: 19, fontWeight: "800" },
  statLabel: { color: COLORS.muted, fontSize: 11, marginTop: 3 },
  dailyCard: { backgroundColor: COLORS.card, borderRadius: 22, padding: 17, borderWidth: 1, borderColor: COLORS.line, marginBottom: 25 },
  dailyTop: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  dailyText: { flex: 1, alignItems: "flex-end" },
  eyebrow: { color: COLORS.greenDark, fontSize: 11, fontWeight: "800", marginBottom: 5 },
  cardTitle: { color: COLORS.ink, fontSize: 16, fontWeight: "800", textAlign: "right" },
  bodyText: { color: COLORS.muted, fontSize: 12, lineHeight: 20, textAlign: "right", marginTop: 5 },
  dailyIllustration: { fontSize: 42, marginLeft: 12 },
  progressTrack: { height: 9, borderRadius: 10, backgroundColor: "#EEF2EE", overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 10, backgroundColor: COLORS.green },
  progressCaption: { color: COLORS.muted, fontSize: 10, textAlign: "right", marginTop: 7 },
  sectionHeading: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  sectionTitle: { color: COLORS.ink, fontSize: 17, fontWeight: "800" },
  levelPill: { color: COLORS.greenDark, backgroundColor: COLORS.greenPale, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, overflow: "hidden", fontSize: 11, fontWeight: "800" },
  pathCard: { backgroundColor: COLORS.card, borderRadius: 22, padding: 17, borderWidth: 1, borderColor: COLORS.line, marginBottom: 15 },
  pathHeader: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  pathTitle: { color: COLORS.ink, fontSize: 16, fontWeight: "800", textAlign: "right" },
  pathSubtitle: { color: COLORS.muted, fontSize: 11, marginTop: 5, textAlign: "right" },
  pathIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: "#EEF5FF", alignItems: "center", justifyContent: "center" },
  pathIconText: { fontSize: 25 },
  lessonNodeRow: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", marginVertical: 22 },
  lessonNodeActive: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.green, borderWidth: 4, borderColor: COLORS.greenPale, alignItems: "center", justifyContent: "center" },
  lessonNodeText: { color: "#FFFFFF", fontSize: 17, fontWeight: "900" },
  pathConnector: { height: 5, width: 34, borderRadius: 5, backgroundColor: "#E8EEE8" },
  lessonNodeLocked: { width: 42, height: 42, borderRadius: 21, backgroundColor: "#F0F2EF", alignItems: "center", justifyContent: "center" },
  lockText: { fontSize: 15 },
  nodeCaption: { color: COLORS.muted, fontSize: 11, textAlign: "center", marginBottom: 13 },
  primaryButton: { backgroundColor: COLORS.green, borderRadius: 15, minHeight: 50, alignItems: "center", justifyContent: "center", paddingHorizontal: 18, borderBottomWidth: 4, borderBottomColor: COLORS.greenDark },
  primaryButtonText: { color: "#FFFFFF", fontSize: 15, fontWeight: "900" },
  buttonDisabled: { backgroundColor: "#C9D2CB", borderBottomColor: "#AEBBB1" },
  buttonPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  tipCard: { flexDirection: "row-reverse", alignItems: "center", backgroundColor: "#FFF7E4", borderRadius: 18, padding: 14, borderWidth: 1, borderColor: "#F6EBCF" },
  tipIcon: { fontSize: 25, marginLeft: 12 },
  tipCopy: { flex: 1, alignItems: "flex-end" },
  tipTitle: { color: COLORS.ink, fontSize: 13, fontWeight: "800" },
  tabBar: { flexDirection: "row-reverse", backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: COLORS.line, paddingTop: 10, paddingBottom: 8, justifyContent: "space-around" },
  tabItem: { flex: 1, alignItems: "center", justifyContent: "center", gap: 3 },
  tabIcon: { fontSize: 20 },
  tabLabel: { color: "#98A39B", fontSize: 10, fontWeight: "700" },
  tabLabelActive: { color: COLORS.greenDark },
  lessonScreen: { flex: 1, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 18 },
  lessonTopBar: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  closeButton: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  closeText: { color: "#A3AEA5", fontSize: 30, lineHeight: 32 },
  lessonProgressTrack: { flex: 1, height: 10, borderRadius: 8, backgroundColor: "#E8EEE8", overflow: "hidden" },
  lessonProgressFill: { height: "100%", backgroundColor: COLORS.green, borderRadius: 8 },
  questionCount: { color: COLORS.muted, fontSize: 12, fontWeight: "800" },
  questionArea: { flex: 1, paddingTop: 35 },
  lessonEyebrow: { color: COLORS.greenDark, fontSize: 12, fontWeight: "800", textAlign: "right" },
  questionTitle: { color: COLORS.ink, fontSize: 23, fontWeight: "900", textAlign: "right", marginTop: 9, marginBottom: 22 },
  wordCard: { backgroundColor: "#FFFFFF", borderRadius: 22, borderWidth: 1, borderColor: COLORS.line, minHeight: 155, alignItems: "center", justifyContent: "center", marginBottom: 25, padding: 18 },
  wordEmoji: { fontSize: 27, marginBottom: 7 },
  wordText: { color: COLORS.ink, fontSize: 30, fontWeight: "900" },
  wordHint: { color: COLORS.muted, fontSize: 12, marginTop: 7 },
  chooseLabel: { color: COLORS.ink, fontSize: 14, fontWeight: "800", textAlign: "right", marginBottom: 12 },
  optionsList: { gap: 10 },
  optionButton: { minHeight: 54, borderRadius: 15, backgroundColor: "#FFFFFF", borderWidth: 1.5, borderColor: COLORS.line, flexDirection: "row-reverse", alignItems: "center", paddingHorizontal: 13 },
  optionCorrect: { backgroundColor: COLORS.greenPale, borderColor: COLORS.green },
  optionWrong: { backgroundColor: COLORS.redPale, borderColor: COLORS.coral },
  optionLetter: { color: COLORS.muted, backgroundColor: "#F3F5F2", borderRadius: 8, overflow: "hidden", paddingHorizontal: 9, paddingVertical: 5, fontSize: 12, fontWeight: "800" },
  optionText: { flex: 1, color: COLORS.ink, fontSize: 14, fontWeight: "700", textAlign: "right", marginHorizontal: 12 },
  optionRadio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: "#C8D2CA", alignItems: "center", justifyContent: "center" },
  optionRadioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.greenDark },
  feedback: { borderRadius: 15, padding: 13, marginTop: 10, marginBottom: 12 },
  feedbackCorrect: { backgroundColor: COLORS.greenPale },
  feedbackWrong: { backgroundColor: COLORS.redPale },
  feedbackTitle: { color: COLORS.ink, fontSize: 14, fontWeight: "900", textAlign: "right" },
  feedbackBody: { color: COLORS.muted, fontSize: 12, textAlign: "right", marginTop: 4 },
  lessonBottom: { paddingTop: 8 },
  profileHero: { alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 22, padding: 25, borderWidth: 1, borderColor: COLORS.line },
  profileAvatar: { width: 76, height: 76, borderRadius: 26, backgroundColor: COLORS.greenPale, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  profileAvatarText: { color: COLORS.greenDark, fontSize: 34, fontWeight: "900" },
  profileName: { color: COLORS.ink, fontSize: 18, fontWeight: "900" },
  profileLevel: { color: COLORS.muted, fontSize: 12, marginTop: 5 },
  profileStats: { flexDirection: "row-reverse", gap: 12, marginTop: 14 },
  profileStat: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 18, alignItems: "center", borderWidth: 1, borderColor: COLORS.line },
  profileStatValue: { color: COLORS.greenDark, fontSize: 22, fontWeight: "900" },
  profileStatLabel: { color: COLORS.muted, fontSize: 11, marginTop: 5 },
  noteCard: { backgroundColor: COLORS.yellowPale, borderRadius: 18, padding: 16, marginTop: 14, alignItems: "flex-end" },
});