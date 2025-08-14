import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Dimensions } from "react-native";
import {
  Card,
  Title,
  Paragraph,
  Button,
  Text,
  useTheme,
  Avatar,
  Chip,
  ProgressBar,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const HomeScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const [userStats] = useState({
    level: 15,
    experience: 1250,
    totalExperience: 2000,
    streak: 7,
    totalStudyTime: 45,
    completedTopics: 23,
    totalTopics: 50,
  });

  const [recentActivities] = useState([
    { id: 1, title: "Matematik - Türev", time: "2 saat önce", type: "study" },
    { id: 2, title: "Fizik - Mekanik", time: "4 saat önce", type: "exam" },
    { id: 3, title: "Kimya - Organik", time: "1 gün önce", type: "question" },
  ]);

  const QuickActionCard = ({ title, subtitle, icon, onPress, color }: any) => (
    <Card
      style={[styles.quickActionCard, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Card.Content style={styles.quickActionContent}>
        <Ionicons name={icon} size={32} color="white" />
        <View style={styles.quickActionText}>
          <Title style={styles.quickActionTitle}>{title}</Title>
          <Paragraph style={styles.quickActionSubtitle}>{subtitle}</Paragraph>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Avatar.Text
              size={50}
              label="YK"
              style={{ backgroundColor: theme.colors.primary }}
            />
            <View style={styles.userDetails}>
              <Title style={styles.userName}>YKS Koç</Title>
              <Text style={styles.userLevel}>Seviye {userStats.level}</Text>
            </View>
          </View>
          <Chip icon="fire" style={styles.streakChip}>
            {userStats.streak} gün
          </Chip>
        </View>

        {/* Progress Section */}
        <Card style={styles.progressCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>İlerleme Durumu</Title>
            <View style={styles.progressItem}>
              <Text style={styles.progressLabel}>Deneyim Puanı</Text>
              <Text style={styles.progressValue}>
                {userStats.experience}/{userStats.totalExperience}
              </Text>
              <ProgressBar
                progress={userStats.experience / userStats.totalExperience}
                color={theme.colors.primary}
                style={styles.progressBar}
              />
            </View>
            <View style={styles.progressItem}>
              <Text style={styles.progressLabel}>Tamamlanan Konular</Text>
              <Text style={styles.progressValue}>
                {userStats.completedTopics}/{userStats.totalTopics}
              </Text>
              <ProgressBar
                progress={userStats.completedTopics / userStats.totalTopics}
                color={theme.colors.tertiary}
                style={styles.progressBar}
              />
            </View>
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Title style={styles.sectionTitle}>Hızlı Erişim</Title>
          <View style={styles.quickActionsGrid}>
            <QuickActionCard
              title="Soru Çöz"
              subtitle="AI ile anında çözüm"
              icon="camera"
              color={theme.colors.primary}
              onPress={() => navigation.navigate("QuestionSolver")}
            />
            <QuickActionCard
              title="Pomodoro"
              subtitle="Odaklan ve çalış"
              icon="timer"
              color={theme.colors.secondary}
              onPress={() => navigation.navigate("Pomodoro")}
            />
            <QuickActionCard
              title="Çalışma Planı"
              subtitle="Kişisel planını gör"
              icon="book"
              color={theme.colors.tertiary}
              onPress={() => navigation.navigate("StudyPlan")}
            />
            <QuickActionCard
              title="Kütüphane"
              subtitle="Yakındaki çalışma alanları"
              icon="location"
              color="#F59E0B"
              onPress={() =>
                navigation.navigate("Profile", { screen: "LibraryFinder" })
              }
            />
          </View>
        </View>

        {/* Recent Activities */}
        <Card style={styles.activitiesCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Son Aktiviteler</Title>
            {recentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={styles.activityIcon}>
                  <Ionicons
                    name={
                      activity.type === "study"
                        ? "book"
                        : activity.type === "exam"
                        ? "document-text"
                        : "help-circle"
                    }
                    size={20}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Study Stats */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Bu Hafta</Title>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{userStats.totalStudyTime}</Text>
                <Text style={styles.statLabel}>Saat Çalışma</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Soru Çözüldü</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Konu Tamamlandı</Text>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  userDetails: {
    marginLeft: 15,
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
  },
  userLevel: {
    fontSize: 14,
    opacity: 0.7,
  },
  streakChip: {
    backgroundColor: "#FEF3C7",
  },
  progressCard: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  progressItem: {
    marginBottom: 15,
  },
  progressLabel: {
    fontSize: 14,
    marginBottom: 5,
  },
  progressValue: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 5,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  quickActionsSection: {
    padding: 20,
    paddingTop: 0,
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickActionCard: {
    width: (width - 60) / 2,
    marginBottom: 15,
  },
  quickActionContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },
  quickActionText: {
    marginLeft: 10,
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 16,
    color: "white",
    marginBottom: 2,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: "white",
    opacity: 0.9,
  },
  activitiesCard: {
    margin: 20,
    marginTop: 0,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: "500",
  },
  activityTime: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  statsCard: {
    margin: 20,
    marginTop: 0,
    marginBottom: 30,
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
});

export default HomeScreen;
