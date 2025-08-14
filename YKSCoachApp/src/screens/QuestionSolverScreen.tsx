import React, { useState, useRef } from "react";
import { View, StyleSheet, Dimensions, Alert, ScrollView } from "react-native";
import {
  Card,
  Title,
  Paragraph,
  Button,
  Text,
  useTheme,
  ActivityIndicator,
  Chip,
  Divider,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Camera } from "expo-camera";

const { width, height } = Dimensions.get("window");

const QuestionSolverScreen = () => {
  const theme = useTheme();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [cameraType, setCameraType] = useState(Camera.Constants.Type.back);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const cameraRef = useRef<Camera>(null);

  React.useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.8,
          base64: true,
        });
        setSelectedImage(photo.uri);
        analyzeQuestion(photo.uri);
      } catch (error) {
        Alert.alert("Hata", "Fotoğraf çekilirken bir hata oluştu.");
      }
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
      analyzeQuestion(result.assets[0].uri);
    }
  };

  const analyzeQuestion = async (imageUri: string) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Simulated AI analysis - in real app, this would call an AI API
    setTimeout(() => {
      const mockResult = {
        subject: "Matematik",
        topic: "Türev",
        difficulty: "Orta",
        solution: {
          steps: [
            "Fonksiyonun türevini al: f'(x) = 2x + 3",
            "Kritik noktaları bul: f'(x) = 0 → 2x + 3 = 0 → x = -3/2",
            "İkinci türevi al: f''(x) = 2",
            "f''(-3/2) = 2 > 0 olduğundan x = -3/2 noktası minimum noktadır.",
          ],
          answer: "x = -3/2",
          explanation:
            "Bu fonksiyonun minimum değeri x = -3/2 noktasında alınır çünkü ikinci türev pozitiftir.",
        },
        similarQuestions: [
          "Türev uygulamaları - Maksimum minimum problemleri",
          "Türev - Kritik nokta analizi",
          "Türev - Monotonluk incelemesi",
        ],
      };
      setAnalysisResult(mockResult);
      setIsAnalyzing(false);
    }, 3000);
  };

  const renderCamera = () => (
    <View style={styles.cameraContainer}>
      <Camera
        ref={cameraRef}
        style={styles.camera}
        type={cameraType}
        ratio="4:3"
      >
        <View style={styles.cameraOverlay}>
          <View style={styles.cameraFrame} />
          <Text style={styles.cameraInstruction}>
            Soruyu çerçeve içine alın
          </Text>
        </View>
      </Camera>
      <View style={styles.cameraControls}>
        <Button
          mode="contained"
          onPress={() =>
            setCameraType(
              cameraType === Camera.Constants.Type.back
                ? Camera.Constants.Type.front
                : Camera.Constants.Type.back
            )
          }
          style={styles.flipButton}
        >
          <Ionicons name="camera-reverse" size={24} color="white" />
        </Button>
        <Button
          mode="contained"
          onPress={takePicture}
          style={styles.captureButton}
          disabled={isAnalyzing}
        >
          <Ionicons name="camera" size={32} color="white" />
        </Button>
        <Button
          mode="outlined"
          onPress={pickImage}
          style={styles.galleryButton}
          disabled={isAnalyzing}
        >
          <Ionicons name="images" size={24} color={theme.colors.primary} />
        </Button>
      </View>
    </View>
  );

  const renderAnalysis = () => (
    <ScrollView style={styles.analysisContainer}>
      <Card style={styles.analysisCard}>
        <Card.Content>
          <View style={styles.analysisHeader}>
            <Chip icon="school" style={styles.subjectChip}>
              {analysisResult.subject}
            </Chip>
            <Chip icon="book" style={styles.topicChip}>
              {analysisResult.topic}
            </Chip>
            <Chip icon="trending-up" style={styles.difficultyChip}>
              {analysisResult.difficulty}
            </Chip>
          </View>

          <Title style={styles.solutionTitle}>Çözüm Adımları</Title>
          {analysisResult.solution.steps.map((step: string, index: number) => (
            <View key={index} style={styles.stepContainer}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}

          <Divider style={styles.divider} />

          <Title style={styles.answerTitle}>Cevap</Title>
          <Card style={styles.answerCard}>
            <Card.Content>
              <Text style={styles.answerText}>
                {analysisResult.solution.answer}
              </Text>
            </Card.Content>
          </Card>

          <Title style={styles.explanationTitle}>Açıklama</Title>
          <Text style={styles.explanationText}>
            {analysisResult.solution.explanation}
          </Text>

          <Title style={styles.similarTitle}>Benzer Sorular</Title>
          {analysisResult.similarQuestions.map(
            (question: string, index: number) => (
              <Chip key={index} style={styles.similarChip} mode="outlined">
                {question}
              </Chip>
            )
          )}
        </Card.Content>
      </Card>

      <View style={styles.actionButtons}>
        <Button
          mode="contained"
          onPress={() => {
            setSelectedImage(null);
            setAnalysisResult(null);
          }}
          style={styles.newQuestionButton}
        >
          Yeni Soru
        </Button>
        <Button
          mode="outlined"
          onPress={() => {
            /* Save to favorites */
          }}
          style={styles.saveButton}
        >
          Kaydet
        </Button>
      </View>
    </ScrollView>
  );

  if (hasPermission === null) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>Kamera izni isteniyor...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (hasPermission === false) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-off" size={64} color={theme.colors.error} />
          <Title style={styles.permissionTitle}>Kamera İzni Gerekli</Title>
          <Paragraph style={styles.permissionText}>
            Soru çözümü için kamera iznine ihtiyacımız var. Lütfen ayarlardan
            izin verin.
          </Paragraph>
          <Button
            mode="contained"
            onPress={pickImage}
            style={styles.galleryFallback}
          >
            Galeriden Seç
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {isAnalyzing && (
        <View style={styles.analyzingOverlay}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.analyzingText}>Soru analiz ediliyor...</Text>
        </View>
      )}

      {selectedImage && analysisResult ? renderAnalysis() : renderCamera()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  cameraFrame: {
    width: width * 0.8,
    height: height * 0.4,
    borderWidth: 2,
    borderColor: "white",
    borderRadius: 10,
  },
  cameraInstruction: {
    color: "white",
    fontSize: 16,
    marginTop: 20,
    textAlign: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 5,
  },
  cameraControls: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    padding: 20,
    backgroundColor: "white",
  },
  flipButton: {
    borderRadius: 25,
  },
  captureButton: {
    borderRadius: 35,
    width: 70,
    height: 70,
  },
  galleryButton: {
    borderRadius: 25,
  },
  analyzingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  analyzingText: {
    color: "white",
    fontSize: 18,
    marginTop: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  permissionTitle: {
    marginTop: 20,
    textAlign: "center",
  },
  permissionText: {
    textAlign: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  galleryFallback: {
    marginTop: 20,
  },
  analysisContainer: {
    flex: 1,
    padding: 20,
  },
  analysisCard: {
    marginBottom: 20,
  },
  analysisHeader: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  subjectChip: {
    backgroundColor: "#DBEAFE",
  },
  topicChip: {
    backgroundColor: "#EDE9FE",
  },
  difficultyChip: {
    backgroundColor: "#D1FAE5",
  },
  solutionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  stepContainer: {
    flexDirection: "row",
    marginBottom: 15,
    alignItems: "flex-start",
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    marginTop: 2,
  },
  stepNumberText: {
    color: "white",
    fontWeight: "bold",
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  divider: {
    marginVertical: 20,
  },
  answerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  answerCard: {
    backgroundColor: "#D1FAE5",
    marginBottom: 20,
  },
  answerText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#059669",
  },
  explanationTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  explanationText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  similarTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  similarChip: {
    marginBottom: 10,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  newQuestionButton: {
    flex: 1,
    marginRight: 10,
  },
  saveButton: {
    flex: 1,
    marginLeft: 10,
  },
});

export default QuestionSolverScreen;
