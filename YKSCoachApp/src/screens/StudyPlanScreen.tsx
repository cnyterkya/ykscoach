import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Dimensions } from "react-native";
import {
  Card,
  Title,
  Paragraph,
  Button,
  Text,
  useTheme,
  ProgressBar,
  Chip,
  List,
  Checkbox,
  FAB,
  Portal,
  Modal,
  TextInput,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const StudyPlanScreen = () => {
  const theme = useTheme();
  const [visible, setVisible] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [newTopic, setNewTopic] = useState("");

  const [subjects] = useState([
    {
      id: "matematik",
      name: "Matematik",
      color: "#2563EB",
      progress: 0.65,
      topics: [
        { id: 1, name: "Türev", completed: true, difficulty: "Orta" },
        { id: 2, name: "İntegral", completed: true, difficulty: "Zor" },
        { id: 3, name: "Limit", completed: false, difficulty: "Kolay" },
        { id: 4, name: "Fonksiyonlar", completed: false, difficulty: "Orta" },
        { id: 5, name: "Trigonometri", completed: false, difficulty: "Zor" },
      ],
    },
    {
      id: "fizik",
      name: "Fizik",
      color: "#7C3AED",
      progress: 0.45,
      topics: [
        { id: 6, name: "Mekanik", completed: true, difficulty: "Orta" },
        { id: 7, name: "Elektrik", completed: false, difficulty: "Zor" },
        { id: 8, name: "Optik", completed: false, difficulty: "Orta" },
        { id: 9, name: "Termodinamik", completed: false, difficulty: "Zor" },
      ],
    },
    {
      id: "kimya",
      name: "Kimya",
      color: "#059669",
      progress: 0.3,
      topics: [
        { id: 10, name: "Organik Kimya", completed: true, difficulty: "Orta" },
        { id: 11, name: "Analitik Kimya", completed: false, difficulty: "Zor" },
        { id: 12, name: "Fizikokimya", completed: false, difficulty: "Zor" },
      ],
    },
    {
      id: "biyoloji",
      name: "Biyoloji",
      color: "#DC2626",
      progress: 0.2,
      topics: [
        {
          id: 13,
          name: "Hücre Biyolojisi",
          completed: false,
          difficulty: "Orta",
        },
        { id: 14, name: "Genetik", completed: false, difficulty: "Zor" },
        { id: 15, name: "Ekoloji", completed: false, difficulty: "Kolay" },
      ],
    },
  ]);

  const [dailyGoals] = useState([
    { id: 1, title: "Matematik - 2 saat", completed: true },
    { id: 2, title: "Fizik - 1.5 saat", completed: false },
    { id: 3, title: "Kimya - 1 saat", completed: false },
    { id: 4, title: "Biyoloji - 1 saat", completed: false },
  ]);

  const [weeklyPlan] = useState([
    { day: "Pazartesi", subjects: ["Matematik", "Fizik"] },
    { day: "Salı", subjects: ["Kimya", "Biyoloji"] },
    { day: "Çarşamba", subjects: ["Matematik", "Fizik"] },
    { day: "Perşembe", subjects: ["Kimya", "Biyoloji"] },
    { day: "Cuma", subjects: ["Matematik", "Fizik"] },
    { day: "Cumartesi", subjects: ["Tüm Dersler"] },
    { day: "Pazar", subjects: ["Tekrar"] },
  ]);

  const filteredSubjects =
    selectedSubject === "all"
      ? subjects
      : subjects.filter((subject) => subject.id === selectedSubject);

  const totalTopics = subjects.reduce(
    (acc, subject) => acc + subject.topics.length,
    0
  );
  const completedTopics = subjects.reduce(
    (acc, subject) =>
      acc + subject.topics.filter((topic) => topic.completed).length,
    0
  );

  const SubjectCard = ({ subject }: any) => (
    <Card style={styles.subjectCard}>
      <Card.Content>
        <View style={styles.subjectHeader}>
          <View style={styles.subjectInfo}>
            <Title style={styles.subjectName}>{subject.name}</Title>
            <Text style={styles.topicCount}>
              {subject.topics.filter((t) => t.completed).length}/
              {subject.topics.length} konu tamamlandı
            </Text>
          </View>
          <View
            style={[styles.subjectIcon, { backgroundColor: subject.color }]}
          >
            <Ionicons name="book" size={24} color="white" />
          </View>
        </View>

        <ProgressBar
          progress={subject.progress}
          color={subject.color}
          style={styles.progressBar}
        />

        <View style={styles.topicsList}>
          {subject.topics.map((topic: any) => (
            <View key={topic.id} style={styles.topicItem}>
              <Checkbox
                status={topic.completed ? "checked" : "unchecked"}
                onPress={() => {
                  /* Toggle topic completion */
                }}
              />
              <View style={styles.topicInfo}>
                <Text
                  style={[
                    styles.topicName,
                    topic.completed && styles.completedTopic,
                  ]}
                >
                  {topic.name}
                </Text>
                <Chip
                  mode="outlined"
                  compact
                  style={[
                    styles.difficultyChip,
                    { borderColor: getDifficultyColor(topic.difficulty) },
                  ]}
                >
                  {topic.difficulty}
                </Chip>
              </View>
            </View>
          ))}
        </View>
      </Card.Content>
    </Card>
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Kolay":
        return "#059669";
      case "Orta":
        return "#F59E0B";
      case "Zor":
        return "#DC2626";
      default:
        return "#6B7280";
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Stats */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Title style={styles.statsTitle}>Genel İlerleme</Title>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {completedTopics}/{totalTopics}
                </Text>
                <Text style={styles.statLabel}>Konu Tamamlandı</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {Math.round((completedTopics / totalTopics) * 100)}%
                </Text>
                <Text style={styles.statLabel}>Genel İlerleme</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>7</Text>
                <Text style={styles.statLabel}>Günlük Streak</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Subject Filter */}
        <View style={styles.filterSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Chip
              selected={selectedSubject === "all"}
              onPress={() => setSelectedSubject("all")}
              style={styles.filterChip}
            >
              Tümü
            </Chip>
            {subjects.map((subject) => (
              <Chip
                key={subject.id}
                selected={selectedSubject === subject.id}
                onPress={() => setSelectedSubject(subject.id)}
                style={styles.filterChip}
              >
                {subject.name}
              </Chip>
            ))}
          </ScrollView>
        </View>

        {/* Subjects */}
        <View style={styles.subjectsSection}>
          {filteredSubjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </View>

        {/* Daily Goals */}
        <Card style={styles.goalsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Günlük Hedefler</Title>
            {dailyGoals.map((goal) => (
              <View key={goal.id} style={styles.goalItem}>
                <Checkbox
                  status={goal.completed ? "checked" : "unchecked"}
                  onPress={() => {
                    /* Toggle goal completion */
                  }}
                />
                <Text
                  style={[
                    styles.goalText,
                    goal.completed && styles.completedGoal,
                  ]}
                >
                  {goal.title}
                </Text>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Weekly Plan */}
        <Card style={styles.weeklyCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Haftalık Plan</Title>
            {weeklyPlan.map((day, index) => (
              <View key={index} style={styles.weeklyItem}>
                <View style={styles.dayHeader}>
                  <Text style={styles.dayName}>{day.day}</Text>
                  <View style={styles.daySubjects}>
                    {day.subjects.map((subject, subIndex) => (
                      <Chip
                        key={subIndex}
                        compact
                        style={styles.daySubjectChip}
                      >
                        {subject}
                      </Chip>
                    ))}
                  </View>
                </View>
              </View>
            ))}
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Add Topic Modal */}
      <Portal>
        <Modal
          visible={visible}
          onDismiss={() => setVisible(false)}
          contentContainerStyle={styles.modalContainer}
        >
          <Title style={styles.modalTitle}>Yeni Konu Ekle</Title>
          <TextInput
            label="Konu Adı"
            value={newTopic}
            onChangeText={setNewTopic}
            style={styles.modalInput}
          />
          <View style={styles.modalButtons}>
            <Button onPress={() => setVisible(false)}>İptal</Button>
            <Button
              mode="contained"
              onPress={() => {
                // Add new topic logic
                setVisible(false);
                setNewTopic("");
              }}
            >
              Ekle
            </Button>
          </View>
        </Modal>
      </Portal>

      <FAB icon="plus" style={styles.fab} onPress={() => setVisible(true)} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statsCard: {
    margin: 20,
    marginBottom: 10,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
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
  },
  filterSection: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  filterChip: {
    marginRight: 10,
  },
  subjectsSection: {
    padding: 20,
    paddingTop: 0,
  },
  subjectCard: {
    marginBottom: 20,
  },
  subjectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  subjectInfo: {
    flex: 1,
  },
  subjectName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  topicCount: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  subjectIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 15,
  },
  topicsList: {
    marginTop: 10,
  },
  topicItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  topicInfo: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginLeft: 10,
  },
  topicName: {
    fontSize: 14,
    flex: 1,
  },
  completedTopic: {
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
  difficultyChip: {
    marginLeft: 10,
  },
  goalsCard: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  goalItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  goalText: {
    fontSize: 14,
    marginLeft: 10,
  },
  completedGoal: {
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
  weeklyCard: {
    margin: 20,
    marginTop: 0,
    marginBottom: 30,
  },
  weeklyItem: {
    marginBottom: 15,
  },
  dayHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayName: {
    fontSize: 16,
    fontWeight: "500",
    width: 100,
  },
  daySubjects: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  daySubjectChip: {
    marginRight: 5,
    marginBottom: 5,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
  },
  modalContainer: {
    backgroundColor: "white",
    padding: 20,
    margin: 20,
    borderRadius: 10,
  },
  modalTitle: {
    marginBottom: 20,
  },
  modalInput: {
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
});

export default StudyPlanScreen;
