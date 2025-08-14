import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  Animated,
  Vibration,
} from "react-native";
import {
  Card,
  Title,
  Paragraph,
  Button,
  Text,
  useTheme,
  ProgressBar,
  Chip,
  Switch,
  Divider,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

const { width, height } = Dimensions.get("window");

const PomodoroScreen = () => {
  const theme = useTheme();
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentMode, setCurrentMode] = useState<
    "work" | "shortBreak" | "longBreak"
  >("work");
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [completedSessions, setCompletedSessions] = useState(0);
  const [totalStudyTime, setTotalStudyTime] = useState(0);
  const [autoStartBreaks, setAutoStartBreaks] = useState(true);
  const [autoStartPomodoros, setAutoStartPomodoros] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const animatedValue = useRef(new Animated.Value(0)).current;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const timerSettings = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const startTimer = () => {
    setIsRunning(true);
    setIsPaused(false);

    if (soundEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const pauseTimer = () => {
    setIsPaused(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const resumeTimer = () => {
    setIsPaused(false);
    if (soundEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(timerSettings[currentMode]);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    animatedValue.setValue(0);
  };

  const skipTimer = () => {
    if (currentMode === "work") {
      setCompletedSessions((prev) => prev + 1);
      setTotalStudyTime((prev) => prev + timerSettings.work - timeLeft);
      setCurrentMode("shortBreak");
      setTimeLeft(timerSettings.shortBreak);
    } else {
      setCurrentMode("work");
      setTimeLeft(timerSettings.work);
    }

    if (soundEnabled) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const switchMode = (mode: "work" | "shortBreak" | "longBreak") => {
    setCurrentMode(mode);
    setTimeLeft(timerSettings[mode]);
    setIsRunning(false);
    setIsPaused(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    animatedValue.setValue(0);
  };

  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Timer completed
            if (soundEnabled) {
              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Success
              );
              Vibration.vibrate(1000);
            }

            if (currentMode === "work") {
              setCompletedSessions((prev) => prev + 1);
              setTotalStudyTime((prev) => prev + timerSettings.work);

              if (autoStartBreaks) {
                const nextMode =
                  completedSessions % 4 === 3 ? "longBreak" : "shortBreak";
                setCurrentMode(nextMode);
                setTimeLeft(timerSettings[nextMode]);
                return timerSettings[nextMode];
              } else {
                setIsRunning(false);
                return 0;
              }
            } else {
              if (autoStartPomodoros) {
                setCurrentMode("work");
                setTimeLeft(timerSettings.work);
                return timerSettings.work;
              } else {
                setIsRunning(false);
                return 0;
              }
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [
    isRunning,
    isPaused,
    currentMode,
    autoStartBreaks,
    autoStartPomodoros,
    completedSessions,
  ]);

  useEffect(() => {
    const progress = 1 - timeLeft / timerSettings[currentMode];
    Animated.timing(animatedValue, {
      toValue: progress,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [timeLeft, currentMode]);

  const getModeColor = () => {
    switch (currentMode) {
      case "work":
        return theme.colors.primary;
      case "shortBreak":
        return theme.colors.secondary;
      case "longBreak":
        return theme.colors.tertiary;
      default:
        return theme.colors.primary;
    }
  };

  const getModeIcon = () => {
    switch (currentMode) {
      case "work":
        return "school";
      case "shortBreak":
        return "cafe";
      case "longBreak":
        return "bed";
      default:
        return "school";
    }
  };

  const getModeTitle = () => {
    switch (currentMode) {
      case "work":
        return "Çalışma Zamanı";
      case "shortBreak":
        return "Kısa Mola";
      case "longBreak":
        return "Uzun Mola";
      default:
        return "Çalışma Zamanı";
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.content}>
        {/* Timer Display */}
        <Card style={styles.timerCard}>
          <Card.Content style={styles.timerContent}>
            <View style={styles.modeHeader}>
              <Ionicons name={getModeIcon()} size={32} color={getModeColor()} />
              <Title style={[styles.modeTitle, { color: getModeColor() }]}>
                {getModeTitle()}
              </Title>
            </View>

            <View style={styles.timerDisplay}>
              <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
            </View>

            <ProgressBar
              progress={animatedValue}
              color={getModeColor()}
              style={styles.progressBar}
            />

            <View style={styles.timerControls}>
              {!isRunning ? (
                <Button
                  mode="contained"
                  onPress={startTimer}
                  style={[
                    styles.controlButton,
                    { backgroundColor: getModeColor() },
                  ]}
                  icon="play"
                >
                  Başlat
                </Button>
              ) : (
                <View style={styles.controlRow}>
                  <Button
                    mode="contained"
                    onPress={isPaused ? resumeTimer : pauseTimer}
                    style={[
                      styles.controlButton,
                      { backgroundColor: getModeColor() },
                    ]}
                    icon={isPaused ? "play" : "pause"}
                  >
                    {isPaused ? "Devam Et" : "Duraklat"}
                  </Button>
                  <Button
                    mode="outlined"
                    onPress={resetTimer}
                    style={styles.controlButton}
                    icon="refresh"
                  >
                    Sıfırla
                  </Button>
                </View>
              )}

              <Button
                mode="text"
                onPress={skipTimer}
                style={styles.skipButton}
                icon="skip-forward"
              >
                Atlat
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Mode Selector */}
        <Card style={styles.modeCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Mod Seçimi</Title>
            <View style={styles.modeSelector}>
              <Chip
                selected={currentMode === "work"}
                onPress={() => switchMode("work")}
                style={styles.modeChip}
                icon="school"
              >
                Çalışma (25dk)
              </Chip>
              <Chip
                selected={currentMode === "shortBreak"}
                onPress={() => switchMode("shortBreak")}
                style={styles.modeChip}
                icon="cafe"
              >
                Kısa Mola (5dk)
              </Chip>
              <Chip
                selected={currentMode === "longBreak"}
                onPress={() => switchMode("longBreak")}
                style={styles.modeChip}
                icon="bed"
              >
                Uzun Mola (15dk)
              </Chip>
            </View>
          </Card.Content>
        </Card>

        {/* Statistics */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>İstatistikler</Title>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{completedSessions}</Text>
                <Text style={styles.statLabel}>Tamamlanan Seans</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {Math.floor(totalStudyTime / 60)}
                </Text>
                <Text style={styles.statLabel}>Toplam Çalışma (dk)</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {Math.floor(totalStudyTime / 3600)}
                </Text>
                <Text style={styles.statLabel}>Toplam Çalışma (sa)</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Settings */}
        <Card style={styles.settingsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Ayarlar</Title>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>
                  Molaları Otomatik Başlat
                </Text>
                <Text style={styles.settingDescription}>
                  Çalışma seansı bitince mola otomatik başlar
                </Text>
              </View>
              <Switch
                value={autoStartBreaks}
                onValueChange={setAutoStartBreaks}
                color={theme.colors.primary}
              />
            </View>

            <Divider style={styles.divider} />

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>
                  Pomodoro'ları Otomatik Başlat
                </Text>
                <Text style={styles.settingDescription}>
                  Mola bitince çalışma seansı otomatik başlar
                </Text>
              </View>
              <Switch
                value={autoStartPomodoros}
                onValueChange={setAutoStartPomodoros}
                color={theme.colors.primary}
              />
            </View>

            <Divider style={styles.divider} />

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Ses ve Titreşim</Text>
                <Text style={styles.settingDescription}>
                  Seans bitiminde bildirim ver
                </Text>
              </View>
              <Switch
                value={soundEnabled}
                onValueChange={setSoundEnabled}
                color={theme.colors.primary}
              />
            </View>
          </Card.Content>
        </Card>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  timerCard: {
    marginBottom: 20,
  },
  timerContent: {
    alignItems: "center",
    paddingVertical: 30,
  },
  modeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  modeTitle: {
    marginLeft: 10,
    fontSize: 20,
  },
  timerDisplay: {
    marginBottom: 30,
  },
  timerText: {
    fontSize: 72,
    fontWeight: "bold",
    fontFamily: "monospace",
  },
  progressBar: {
    width: "100%",
    height: 8,
    borderRadius: 4,
    marginBottom: 30,
  },
  timerControls: {
    alignItems: "center",
  },
  controlRow: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 15,
  },
  controlButton: {
    minWidth: 120,
  },
  skipButton: {
    marginTop: 10,
  },
  modeCard: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  modeSelector: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  modeChip: {
    marginBottom: 10,
  },
  statsCard: {
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2563EB",
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 5,
    textAlign: "center",
  },
  settingsCard: {
    marginBottom: 20,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
  },
  settingInfo: {
    flex: 1,
    marginRight: 15,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
  settingDescription: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  divider: {
    marginVertical: 5,
  },
});

export default PomodoroScreen;
