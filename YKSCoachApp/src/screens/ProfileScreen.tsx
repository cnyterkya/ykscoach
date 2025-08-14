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
  List,
  Switch,
  Divider,
  Chip,
  ProgressBar,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const ProfileScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [userStats] = useState({
    level: 15,
    experience: 1250,
    totalExperience: 2000,
    streak: 7,
    totalStudyTime: 45,
    completedTopics: 23,
    totalTopics: 50,
    questionsSolved: 156,
    examsTaken: 12,
  });

  const [achievements] = useState([
    {
      id: 1,
      name: "İlk Adım",
      description: "İlk soruyu çözdün",
      icon: "star",
      unlocked: true,
    },
    {
      id: 2,
      name: "Çalışkan",
      description: "7 gün üst üste çalıştın",
      icon: "fire",
      unlocked: true,
    },
    {
      id: 3,
      name: "Matematik Ustası",
      description: "50 matematik sorusu çözdün",
      icon: "calculator",
      unlocked: true,
    },
    {
      id: 4,
      name: "Hız Ustası",
      description: "1 saatte 10 soru çözdün",
      icon: "flash",
      unlocked: false,
    },
    {
      id: 5,
      name: "Mükemmeliyetçi",
      description: "10 soru üst üste doğru",
      icon: "trophy",
      unlocked: false,
    },
  ]);

  const [studyHistory] = useState([
    { date: "Bugün", time: "3 saat", subjects: ["Matematik", "Fizik"] },
    { date: "Dün", time: "2.5 saat", subjects: ["Kimya", "Biyoloji"] },
    {
      date: "2 gün önce",
      time: "4 saat",
      subjects: ["Matematik", "Fizik", "Kimya"],
    },
    { date: "3 gün önce", time: "1.5 saat", subjects: ["Biyoloji"] },
  ]);

  const ProfileMenuItem = ({
    icon,
    title,
    subtitle,
    onPress,
    showArrow = true,
  }: any) => (
    <List.Item
      title={title}
      description={subtitle}
      left={(props) => <List.Icon {...props} icon={icon} />}
      right={
        showArrow
          ? (props) => <List.Icon {...props} icon="chevron-right" />
          : undefined
      }
      onPress={onPress}
      style={styles.menuItem}
    />
  );

  const AchievementCard = ({ achievement }: any) => (
    <View style={styles.achievementItem}>
      <View style={styles.achievementIcon}>
        <Ionicons
          name={achievement.icon as any}
          size={24}
          color={
            achievement.unlocked
              ? theme.colors.primary
              : theme.colors.onSurfaceVariant
          }
        />
      </View>
      <View style={styles.achievementInfo}>
        <Text
          style={[
            styles.achievementName,
            !achievement.unlocked && styles.lockedAchievement,
          ]}
        >
          {achievement.name}
        </Text>
        <Text
          style={[
            styles.achievementDescription,
            !achievement.unlocked && styles.lockedAchievement,
          ]}
        >
          {achievement.description}
        </Text>
      </View>
      {achievement.unlocked && (
        <Ionicons
          name="checkmark-circle"
          size={20}
          color={theme.colors.primary}
        />
      )}
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <Card style={styles.profileCard}>
          <Card.Content style={styles.profileContent}>
            <View style={styles.profileHeader}>
              <Avatar.Text
                size={80}
                label="YK"
                style={{ backgroundColor: theme.colors.primary }}
              />
              <View style={styles.profileInfo}>
                <Title style={styles.profileName}>YKS Koç</Title>
                <Text style={styles.profileLevel}>
                  Seviye {userStats.level}
                </Text>
                <Chip icon="fire" style={styles.streakChip}>
                  {userStats.streak} günlük streak
                </Chip>
              </View>
            </View>

            <View style={styles.progressSection}>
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
          </Card.Content>
        </Card>

        {/* Quick Stats */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>İstatistikler</Title>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{userStats.totalStudyTime}</Text>
                <Text style={styles.statLabel}>Saat Çalışma</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {userStats.questionsSolved}
                </Text>
                <Text style={styles.statLabel}>Soru Çözüldü</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{userStats.examsTaken}</Text>
                <Text style={styles.statLabel}>Sınav Verildi</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {userStats.completedTopics}
                </Text>
                <Text style={styles.statLabel}>Konu Tamamlandı</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Study History */}
        <Card style={styles.historyCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Çalışma Geçmişi</Title>
            {studyHistory.map((day, index) => (
              <View key={index} style={styles.historyItem}>
                <View style={styles.historyDate}>
                  <Text style={styles.historyDay}>{day.date}</Text>
                  <Text style={styles.historyTime}>{day.time}</Text>
                </View>
                <View style={styles.historySubjects}>
                  {day.subjects.map((subject, subIndex) => (
                    <Chip key={subIndex} compact style={styles.subjectChip}>
                      {subject}
                    </Chip>
                  ))}
                </View>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Achievements */}
        <Card style={styles.achievementsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Başarılar</Title>
            {achievements.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </Card.Content>
        </Card>

        {/* Settings */}
        <Card style={styles.settingsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Ayarlar</Title>

            <ProfileMenuItem
              icon="library"
              title="Kütüphane Bulucu"
              subtitle="Yakındaki çalışma alanlarını keşfet"
              onPress={() => navigation.navigate("LibraryFinder")}
            />

            <Divider />

            <ProfileMenuItem
              icon="chart-line"
              title="Sınav Analizi"
              subtitle="Detaylı performans raporları"
              onPress={() => navigation.navigate("ExamAnalysis")}
            />

            <Divider />

            <ProfileMenuItem
              icon="download"
              title="Veri Yedekleme"
              subtitle="Çalışma verilerini yedekle"
              onPress={() => {
                /* Backup logic */
              }}
            />

            <Divider />

            <ProfileMenuItem
              icon="share"
              title="Arkadaşlarını Davet Et"
              subtitle="Uygulamayı paylaş"
              onPress={() => {
                /* Share logic */
              }}
            />
          </Card.Content>
        </Card>

        {/* Preferences */}
        <Card style={styles.preferencesCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Tercihler</Title>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <Text style={styles.preferenceLabel}>Bildirimler</Text>
                <Text style={styles.preferenceDescription}>
                  Çalışma hatırlatıcıları ve başarı bildirimleri
                </Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                color={theme.colors.primary}
              />
            </View>

            <Divider style={styles.divider} />

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <Text style={styles.preferenceLabel}>Karanlık Mod</Text>
                <Text style={styles.preferenceDescription}>
                  Göz yorgunluğunu azaltmak için karanlık tema
                </Text>
              </View>
              <Switch
                value={darkModeEnabled}
                onValueChange={setDarkModeEnabled}
                color={theme.colors.primary}
              />
            </View>

            <Divider style={styles.divider} />

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <Text style={styles.preferenceLabel}>Ses Efektleri</Text>
                <Text style={styles.preferenceDescription}>
                  Pomodoro ve başarı sesleri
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

        {/* Support */}
        <Card style={styles.supportCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Destek</Title>

            <ProfileMenuItem
              icon="help-circle"
              title="Yardım Merkezi"
              subtitle="Sık sorulan sorular"
              onPress={() => {
                /* Help logic */
              }}
            />

            <Divider />

            <ProfileMenuItem
              icon="mail"
              title="Bize Ulaşın"
              subtitle="Geri bildirim ve öneriler"
              onPress={() => {
                /* Contact logic */
              }}
            />

            <Divider />

            <ProfileMenuItem
              icon="document-text"
              title="Gizlilik Politikası"
              subtitle="Veri kullanımı hakkında"
              onPress={() => {
                /* Privacy policy */
              }}
            />

            <Divider />

            <ProfileMenuItem
              icon="information-circle"
              title="Hakkında"
              subtitle="Uygulama bilgileri"
              onPress={() => {
                /* About logic */
              }}
            />
          </Card.Content>
        </Card>

        {/* Logout */}
        <Button
          mode="outlined"
          onPress={() => {
            /* Logout logic */
          }}
          style={styles.logoutButton}
          icon="log-out"
        >
          Çıkış Yap
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileCard: {
    margin: 20,
    marginBottom: 10,
  },
  profileContent: {
    paddingVertical: 20,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  profileInfo: {
    marginLeft: 20,
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: "bold",
  },
  profileLevel: {
    fontSize: 16,
    opacity: 0.7,
    marginTop: 2,
  },
  streakChip: {
    backgroundColor: "#FEF3C7",
    marginTop: 10,
    alignSelf: "flex-start",
  },
  progressSection: {
    marginTop: 10,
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
  statsCard: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statItem: {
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
    textAlign: "center",
  },
  historyCard: {
    margin: 20,
    marginTop: 0,
  },
  historyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  historyDate: {
    flex: 1,
  },
  historyDay: {
    fontSize: 14,
    fontWeight: "500",
  },
  historyTime: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  historySubjects: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  subjectChip: {
    marginLeft: 5,
    marginBottom: 5,
  },
  achievementsCard: {
    margin: 20,
    marginTop: 0,
  },
  achievementItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementName: {
    fontSize: 14,
    fontWeight: "500",
  },
  achievementDescription: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  lockedAchievement: {
    opacity: 0.5,
  },
  settingsCard: {
    margin: 20,
    marginTop: 0,
  },
  menuItem: {
    paddingVertical: 5,
  },
  preferencesCard: {
    margin: 20,
    marginTop: 0,
  },
  preferenceItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
  },
  preferenceInfo: {
    flex: 1,
    marginRight: 15,
  },
  preferenceLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
  preferenceDescription: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  divider: {
    marginVertical: 5,
  },
  supportCard: {
    margin: 20,
    marginTop: 0,
  },
  logoutButton: {
    margin: 20,
    marginTop: 0,
    marginBottom: 30,
  },
});

export default ProfileScreen;
