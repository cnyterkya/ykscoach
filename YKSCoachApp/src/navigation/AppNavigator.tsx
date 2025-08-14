import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "react-native-paper";

// Screens
import HomeScreen from "../screens/HomeScreen";
import QuestionSolverScreen from "../screens/QuestionSolverScreen";
import StudyPlanScreen from "../screens/StudyPlanScreen";
import PomodoroScreen from "../screens/PomodoroScreen";
import ProfileScreen from "../screens/ProfileScreen";
import ExamAnalysisScreen from "../screens/ExamAnalysisScreen";
import LibraryFinderScreen from "../screens/LibraryFinderScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="HomeMain"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="ExamAnalysis"
      component={ExamAnalysisScreen}
      options={{ title: "Sınav Analizi" }}
    />
  </Stack.Navigator>
);

const QuestionSolverStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="QuestionSolverMain"
      component={QuestionSolverScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const StudyPlanStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="StudyPlanMain"
      component={StudyPlanScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const PomodoroStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="PomodoroMain"
      component={PomodoroScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="ProfileMain"
      component={ProfileScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="LibraryFinder"
      component={LibraryFinderScreen}
      options={{ title: "Kütüphane Bulucu" }}
    />
  </Stack.Navigator>
);

const AppNavigator = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "QuestionSolver") {
            iconName = focused ? "camera" : "camera-outline";
          } else if (route.name === "StudyPlan") {
            iconName = focused ? "book" : "book-outline";
          } else if (route.name === "Pomodoro") {
            iconName = focused ? "timer" : "timer-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          } else {
            iconName = "help-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.outlineVariant,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{ title: "Ana Sayfa" }}
      />
      <Tab.Screen
        name="QuestionSolver"
        component={QuestionSolverStack}
        options={{ title: "Soru Çözüm" }}
      />
      <Tab.Screen
        name="StudyPlan"
        component={StudyPlanStack}
        options={{ title: "Çalışma Planı" }}
      />
      <Tab.Screen
        name="Pomodoro"
        component={PomodoroStack}
        options={{ title: "Pomodoro" }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{ title: "Profil" }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
