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
  DataTable,
  SegmentedButtons,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const ExamAnalysisScreen = () => {
  const theme = useTheme();
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  const [examStats] = useState({
    totalExams: 12,
    averageScore: 78.5,
    bestScore: 92,
    worstScore: 65,
    totalQuestions: 240,
    correctAnswers: 188,
    incorrectAnswers: 52,
  });

  const [subjectPerformance] = useState([
    {
      subject: "Matematik",
      score: 85,
      questions: 60,
      correct: 51,
      color: "#2563EB",
    },
    {
      subject: "Fizik",
      score: 72,
      questions: 40,
      correct: 29,
      color: "#7C3AED",
    },
    {
      subject: "Kimya",
      score: 80,
      questions: 40,
      correct: 32,
      color: "#059669",
    },
    {
      subject: "Biyoloji",
      score: 75,
      questions: 40,
      correct: 30,
      color: "#DC2626",
    },
    {
      subject: "Türkçe",
      score: 82,
      questions: 40,
      correct: 33,
      color: "#F59E0B",
    },
    {
      subject: "Sosyal",
      score: 78,
      questions: 20,
      correct: 16,
      color: "#EC4899",
    },
  ]);

  const [recentExams] = useState([
    {
      id: 1,
      name: "TYT Deneme 12",
      date: "14 Ağustos",
      score: 85,
      total: 120,
      correct: 102,
    },
    {
      id: 2,
      name: "AYT Deneme 8",
      date: "12 Ağustos",
      score: 72,
      total: 160,
      correct: 115,
    },
    {
      id: 3,
      name: "TYT Deneme 11",
      date: "10 Ağustos",
      score: 78,
      total: 120,
      correct: 94,
    },
    {
      id: 4,
      name: "AYT Deneme 7",
      date: "8 Ağustos",
      score: 80,
      total: 160,
      correct: 128,
    },
  ]);

  const [weakTopics] = useState([
    {
      topic: "Türev Uygulamaları",
      subject: "Matematik",
      accuracy: 45,
      questions: 20,
    },
    {
      topic: "Elektrik Devreleri",
      subject: "Fizik",
      accuracy: 52,
      questions: 15,
    },
    { topic: "Organik Kimya", subject: "Kimya", accuracy: 58, questions: 25 },
    { topic: "Genetik", subject: "Biyoloji", accuracy: 62, questions: 18 },
  ]);

  const [strongTopics] = useState([
    { topic: "Limit", subject: "Matematik", accuracy: 92, questions: 15 },
    { topic: "Mekanik", subject: "Fizik", accuracy: 88, questions: 20 },
    { topic: "Analitik Kimya", subject: "Kimya", accuracy: 85, questions: 12 },
    {
      topic: "Hücre Biyolojisi",
      subject: "Biyoloji",
      accuracy: 90,
      questions: 16,
    },
  ]);

  const SubjectPerformanceCard = ({ subject }: any) => (
    <Card style={styles.subjectCard}>
      <Card.Content>
        <View style={styles.subjectHeader}>
          <View style={styles.subjectInfo}>
            <Title style={styles.subjectName}>{subject.subject}</Title>
            <Text style={styles.subjectScore}>{subject.score}%</Text>
          </View>
          <View
            style={[styles.subjectIcon, { backgroundColor: subject.color }]}
          >
            <Ionicons name="school" size={24} color="white" />
          </View>
        </View>

        <ProgressBar
          progress={subject.score / 100}
          color={subject.color}
          style={styles.progressBar}
        />

        <View style={styles.subjectStats}>
          <Text style={styles.statText}>
            {subject.correct}/{subject.questions} doğru
          </Text>
          <Text style={styles.statText}>
            {Math.round((subject.correct / subject.questions) * 100)}% başarı
          </Text>
        </View>
      </Card.Content>
    </Card>
  );

  const ExamHistoryRow = ({ exam }: any) => (
    <DataTable.Row>
      <DataTable.Cell>
        <View>
          <Text style={styles.examName}>{exam.name}</Text>
          <Text style={styles.examDate}>{exam.date}</Text>
        </View>
      </DataTable.Cell>
      <DataTable.Cell numeric>
        <Text style={styles.examScore}>{exam.score}%</Text>
      </DataTable.Cell>
      <DataTable.Cell numeric>
        <Text style={styles.examCorrect}>
          {exam.correct}/{exam.total}
        </Text>
      </DataTable.Cell>
    </DataTable.Row>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          <SegmentedButtons
            value={selectedPeriod}
            onValueChange={setSelectedPeriod}
            buttons={[
              { value: "week", label: "Hafta" },
              { value: "month", label: "Ay" },
              { value: "year", label: "Yıl" },
            ]}
          />
        </View>

        {/* Overall Stats */}
        <Card style={styles.overallCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Genel Performans</Title>
            <View style={styles.overallStats}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{examStats.averageScore}%</Text>
                <Text style={styles.statLabel}>Ortalama</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{examStats.bestScore}%</Text>
                <Text style={styles.statLabel}>En İyi</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{examStats.totalExams}</Text>
                <Text style={styles.statLabel}>Toplam Sınav</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{examStats.correctAnswers}</Text>
                <Text style={styles.statLabel}>Doğru Cevap</Text>
              </View>
            </View>

            <View style={styles.accuracySection}>
              <Text style={styles.accuracyLabel}>Genel Doğruluk Oranı</Text>
              <Text style={styles.accuracyValue}>
                {Math.round(
                  (examStats.correctAnswers / examStats.totalQuestions) * 100
                )}
                %
              </Text>
              <ProgressBar
                progress={examStats.correctAnswers / examStats.totalQuestions}
                color={theme.colors.primary}
                style={styles.accuracyBar}
              />
            </View>
          </Card.Content>
        </Card>

        {/* Subject Performance */}
        <Card style={styles.subjectsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Ders Bazında Performans</Title>
            {subjectPerformance.map((subject) => (
              <SubjectPerformanceCard key={subject.subject} subject={subject} />
            ))}
          </Card.Content>
        </Card>

        {/* Weak Topics */}
        <Card style={styles.weakTopicsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>
              Geliştirilmesi Gereken Konular
            </Title>
            {weakTopics.map((topic, index) => (
              <View key={index} style={styles.topicItem}>
                <View style={styles.topicInfo}>
                  <Text style={styles.topicName}>{topic.topic}</Text>
                  <Text style={styles.topicSubject}>{topic.subject}</Text>
                </View>
                <View style={styles.topicStats}>
                  <Text style={styles.topicAccuracy}>{topic.accuracy}%</Text>
                  <Text style={styles.topicQuestions}>
                    {topic.questions} soru
                  </Text>
                </View>
                <ProgressBar
                  progress={topic.accuracy / 100}
                  color={theme.colors.error}
                  style={styles.topicProgress}
                />
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Strong Topics */}
        <Card style={styles.strongTopicsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Güçlü Olduğun Konular</Title>
            {strongTopics.map((topic, index) => (
              <View key={index} style={styles.topicItem}>
                <View style={styles.topicInfo}>
                  <Text style={styles.topicName}>{topic.topic}</Text>
                  <Text style={styles.topicSubject}>{topic.subject}</Text>
                </View>
                <View style={styles.topicStats}>
                  <Text style={styles.topicAccuracy}>{topic.accuracy}%</Text>
                  <Text style={styles.topicQuestions}>
                    {topic.questions} soru
                  </Text>
                </View>
                <ProgressBar
                  progress={topic.accuracy / 100}
                  color={theme.colors.tertiary}
                  style={styles.topicProgress}
                />
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Recent Exams */}
        <Card style={styles.recentExamsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Son Sınavlar</Title>
            <DataTable>
              <DataTable.Header>
                <DataTable.Title>Sınav</DataTable.Title>
                <DataTable.Title numeric>Puan</DataTable.Title>
                <DataTable.Title numeric>Doğru</DataTable.Title>
              </DataTable.Header>
              {recentExams.map((exam) => (
                <ExamHistoryRow key={exam.id} exam={exam} />
              ))}
            </DataTable>
          </Card.Content>
        </Card>

        {/* Recommendations */}
        <Card style={styles.recommendationsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Öneriler</Title>
            <View style={styles.recommendationItem}>
              <Ionicons name="bulb" size={24} color={theme.colors.primary} />
              <View style={styles.recommendationContent}>
                <Text style={styles.recommendationTitle}>
                  Türev Uygulamalarına Odaklan
                </Text>
                <Text style={styles.recommendationText}>
                  Bu konuda %45 başarı oranın var. Daha fazla pratik yaparak
                  geliştirebilirsin.
                </Text>
              </View>
            </View>

            <View style={styles.recommendationItem}>
              <Ionicons
                name="trending-up"
                size={24}
                color={theme.colors.tertiary}
              />
              <View style={styles.recommendationContent}>
                <Text style={styles.recommendationTitle}>
                  Limit Konusunu Güçlendir
                </Text>
                <Text style={styles.recommendationText}>
                  %92 başarı oranınla bu konuda çok iyisin. Diğer konulara da bu
                  seviyeyi yakalayabilirsin.
                </Text>
              </View>
            </View>

            <View style={styles.recommendationItem}>
              <Ionicons name="time" size={24} color={theme.colors.secondary} />
              <View style={styles.recommendationContent}>
                <Text style={styles.recommendationTitle}>Zaman Yönetimi</Text>
                <Text style={styles.recommendationText}>
                  Sınavlarda zaman sıkıntısı yaşıyorsun. Hızlı soru çözme
                  tekniklerini geliştir.
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  periodSelector: {
    padding: 20,
    paddingBottom: 10,
  },
  overallCard: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  overallStats: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    width: (width - 80) / 2,
    alignItems: "center",
    marginBottom: 15,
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
  accuracySection: {
    marginTop: 10,
  },
  accuracyLabel: {
    fontSize: 14,
    marginBottom: 5,
  },
  accuracyValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 5,
  },
  accuracyBar: {
    height: 8,
    borderRadius: 4,
  },
  subjectsCard: {
    margin: 20,
    marginTop: 0,
  },
  subjectCard: {
    marginBottom: 15,
  },
  subjectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  subjectInfo: {
    flex: 1,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: "500",
  },
  subjectScore: {
    fontSize: 14,
    color: "#2563EB",
    fontWeight: "bold",
  },
  subjectIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    marginBottom: 10,
  },
  subjectStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statText: {
    fontSize: 12,
    opacity: 0.7,
  },
  weakTopicsCard: {
    margin: 20,
    marginTop: 0,
  },
  strongTopicsCard: {
    margin: 20,
    marginTop: 0,
  },
  topicItem: {
    marginBottom: 15,
  },
  topicInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  topicName: {
    fontSize: 14,
    fontWeight: "500",
  },
  topicSubject: {
    fontSize: 12,
    opacity: 0.7,
  },
  topicStats: {
    alignItems: "flex-end",
  },
  topicAccuracy: {
    fontSize: 14,
    fontWeight: "bold",
  },
  topicQuestions: {
    fontSize: 12,
    opacity: 0.7,
  },
  topicProgress: {
    height: 4,
    borderRadius: 2,
    marginTop: 5,
  },
  recentExamsCard: {
    margin: 20,
    marginTop: 0,
  },
  examName: {
    fontSize: 14,
    fontWeight: "500",
  },
  examDate: {
    fontSize: 12,
    opacity: 0.7,
  },
  examScore: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#2563EB",
  },
  examCorrect: {
    fontSize: 14,
  },
  recommendationsCard: {
    margin: 20,
    marginTop: 0,
    marginBottom: 30,
  },
  recommendationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  recommendationContent: {
    flex: 1,
    marginLeft: 15,
  },
  recommendationTitle: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 5,
  },
  recommendationText: {
    fontSize: 12,
    opacity: 0.7,
    lineHeight: 16,
  },
});

export default ExamAnalysisScreen;
