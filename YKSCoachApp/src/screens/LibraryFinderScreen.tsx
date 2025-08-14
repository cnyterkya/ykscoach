import React, { useState, useEffect } from "react";
import { View, ScrollView, StyleSheet, Dimensions, Alert } from "react-native";
import {
  Card,
  Title,
  Paragraph,
  Button,
  Text,
  useTheme,
  Chip,
  List,
  Searchbar,
  Divider,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";

const { width } = Dimensions.get("window");

const LibraryFinderScreen = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [userLocation, setUserLocation] =
    useState<Location.LocationObject | null>(null);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  const [libraries] = useState([
    {
      id: 1,
      name: "İstanbul Üniversitesi Kütüphanesi",
      type: "university",
      distance: 0.8,
      rating: 4.5,
      openNow: true,
      address: "Beyazıt, Fatih/İstanbul",
      features: ["WiFi", "Sessiz", "Çalışma Masaları", "Klima"],
      hours: "08:00 - 22:00",
      phone: "0212 440 00 00",
      capacity: "Yüksek",
    },
    {
      id: 2,
      name: "Beyazıt Devlet Kütüphanesi",
      type: "public",
      distance: 1.2,
      rating: 4.2,
      openNow: true,
      address: "Beyazıt Meydanı, Fatih/İstanbul",
      features: ["WiFi", "Sessiz", "Tarihi Bina", "Geniş Koleksiyon"],
      hours: "09:00 - 21:00",
      phone: "0212 522 24 88",
      capacity: "Orta",
    },
    {
      id: 3,
      name: "Süleymaniye Kütüphanesi",
      type: "historical",
      distance: 1.5,
      rating: 4.8,
      openNow: false,
      address: "Süleymaniye, Fatih/İstanbul",
      features: ["Tarihi", "Sessiz", "Manzara", "Özel Koleksiyon"],
      hours: "09:00 - 17:00",
      phone: "0212 528 29 50",
      capacity: "Düşük",
    },
    {
      id: 4,
      name: "Boğaziçi Üniversitesi Kütüphanesi",
      type: "university",
      distance: 3.2,
      rating: 4.6,
      openNow: true,
      address: "Bebek, Beşiktaş/İstanbul",
      features: ["WiFi", "Modern", "24/7 Erişim", "Kafeterya"],
      hours: "24 Saat",
      phone: "0212 359 54 00",
      capacity: "Yüksek",
    },
    {
      id: 5,
      name: "Kadıköy Halk Kütüphanesi",
      type: "public",
      distance: 4.1,
      rating: 4.0,
      openNow: true,
      address: "Kadıköy Merkez, Kadıköy/İstanbul",
      features: ["WiFi", "Çocuk Bölümü", "Etkinlikler"],
      hours: "08:30 - 20:30",
      phone: "0216 337 86 34",
      capacity: "Orta",
    },
  ]);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    setIsLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Konum İzni",
          "Yakındaki kütüphaneleri bulmak için konum iznine ihtiyacımız var."
        );
        setIsLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setUserLocation(location);
    } catch (error) {
      Alert.alert("Hata", "Konum alınamadı. Lütfen tekrar deneyin.");
    }
    setIsLoading(false);
  };

  const filteredLibraries = libraries.filter((library) => {
    const matchesSearch =
      library.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      library.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      selectedFilter === "all" || library.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "university":
        return "school";
      case "public":
        return "library";
      case "historical":
        return "castle";
      default:
        return "library";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "university":
        return theme.colors.primary;
      case "public":
        return theme.colors.secondary;
      case "historical":
        return theme.colors.tertiary;
      default:
        return theme.colors.primary;
    }
  };

  const getCapacityColor = (capacity: string) => {
    switch (capacity) {
      case "Yüksek":
        return theme.colors.tertiary;
      case "Orta":
        return theme.colors.secondary;
      case "Düşük":
        return theme.colors.error;
      default:
        return theme.colors.primary;
    }
  };

  const LibraryCard = ({ library }: any) => (
    <Card style={styles.libraryCard}>
      <Card.Content>
        <View style={styles.libraryHeader}>
          <View style={styles.libraryInfo}>
            <Title style={styles.libraryName}>{library.name}</Title>
            <View style={styles.libraryMeta}>
              <Chip
                icon={getTypeIcon(library.type)}
                style={[
                  styles.typeChip,
                  { backgroundColor: getTypeColor(library.type) + "20" },
                ]}
                textStyle={{ color: getTypeColor(library.type) }}
              >
                {library.type === "university"
                  ? "Üniversite"
                  : library.type === "public"
                  ? "Halk"
                  : "Tarihi"}
              </Chip>
              <Chip icon="star" style={styles.ratingChip}>
                {library.rating}
              </Chip>
              <Chip icon="location" style={styles.distanceChip}>
                {library.distance} km
              </Chip>
            </View>
          </View>
          <View style={styles.statusIndicator}>
            <Ionicons
              name={library.openNow ? "checkmark-circle" : "close-circle"}
              size={24}
              color={
                library.openNow ? theme.colors.tertiary : theme.colors.error
              }
            />
            <Text
              style={[
                styles.statusText,
                {
                  color: library.openNow
                    ? theme.colors.tertiary
                    : theme.colors.error,
                },
              ]}
            >
              {library.openNow ? "Açık" : "Kapalı"}
            </Text>
          </View>
        </View>

        <Text style={styles.libraryAddress}>{library.address}</Text>

        <View style={styles.libraryDetails}>
          <View style={styles.detailItem}>
            <Ionicons
              name="time"
              size={16}
              color={theme.colors.onSurfaceVariant}
            />
            <Text style={styles.detailText}>{library.hours}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons
              name="call"
              size={16}
              color={theme.colors.onSurfaceVariant}
            />
            <Text style={styles.detailText}>{library.phone}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons
              name="people"
              size={16}
              color={theme.colors.onSurfaceVariant}
            />
            <Text
              style={[
                styles.detailText,
                { color: getCapacityColor(library.capacity) },
              ]}
            >
              Kapasite: {library.capacity}
            </Text>
          </View>
        </View>

        <View style={styles.featuresContainer}>
          {library.features.map((feature, index) => (
            <Chip key={index} compact style={styles.featureChip}>
              {feature}
            </Chip>
          ))}
        </View>

        <View style={styles.actionButtons}>
          <Button
            mode="outlined"
            onPress={() => {
              /* Navigate to library */
            }}
            style={styles.actionButton}
            icon="directions"
          >
            Yol Tarifi
          </Button>
          <Button
            mode="contained"
            onPress={() => {
              /* Call library */
            }}
            style={styles.actionButton}
            icon="call"
          >
            Ara
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.header}>
        <Searchbar
          placeholder="Kütüphane ara..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
        >
          <Chip
            selected={selectedFilter === "all"}
            onPress={() => setSelectedFilter("all")}
            style={styles.filterChip}
          >
            Tümü
          </Chip>
          <Chip
            selected={selectedFilter === "university"}
            onPress={() => setSelectedFilter("university")}
            style={styles.filterChip}
            icon="school"
          >
            Üniversite
          </Chip>
          <Chip
            selected={selectedFilter === "public"}
            onPress={() => setSelectedFilter("public")}
            style={styles.filterChip}
            icon="library"
          >
            Halk
          </Chip>
          <Chip
            selected={selectedFilter === "historical"}
            onPress={() => setSelectedFilter("historical")}
            style={styles.filterChip}
            icon="castle"
          >
            Tarihi
          </Chip>
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <Ionicons name="location" size={48} color={theme.colors.primary} />
            <Text style={styles.loadingText}>Konum alınıyor...</Text>
          </View>
        ) : (
          <>
            {userLocation ? (
              <Card style={styles.locationCard}>
                <Card.Content>
                  <View style={styles.locationInfo}>
                    <Ionicons
                      name="location"
                      size={24}
                      color={theme.colors.primary}
                    />
                    <View style={styles.locationText}>
                      <Text style={styles.locationTitle}>Mevcut Konum</Text>
                      <Text style={styles.locationCoords}>
                        {userLocation.coords.latitude.toFixed(4)},{" "}
                        {userLocation.coords.longitude.toFixed(4)}
                      </Text>
                    </View>
                  </View>
                </Card.Content>
              </Card>
            ) : (
              <Card style={styles.locationCard}>
                <Card.Content>
                  <View style={styles.locationInfo}>
                    <Ionicons
                      name="location-off"
                      size={24}
                      color={theme.colors.error}
                    />
                    <View style={styles.locationText}>
                      <Text style={styles.locationTitle}>Konum Alınamadı</Text>
                      <Text style={styles.locationCoords}>
                        Konum izni verilmedi veya alınamadı
                      </Text>
                    </View>
                  </View>
                  <Button
                    mode="outlined"
                    onPress={getCurrentLocation}
                    style={styles.retryButton}
                    icon="refresh"
                  >
                    Tekrar Dene
                  </Button>
                </Card.Content>
              </Card>
            )}

            <View style={styles.librariesContainer}>
              <Title style={styles.sectionTitle}>
                Yakındaki Kütüphaneler ({filteredLibraries.length})
              </Title>

              {filteredLibraries.length === 0 ? (
                <Card style={styles.emptyCard}>
                  <Card.Content style={styles.emptyContent}>
                    <Ionicons
                      name="search"
                      size={48}
                      color={theme.colors.onSurfaceVariant}
                    />
                    <Text style={styles.emptyText}>Kütüphane bulunamadı</Text>
                    <Text style={styles.emptySubtext}>
                      Arama kriterlerinizi değiştirmeyi deneyin
                    </Text>
                  </Card.Content>
                </Card>
              ) : (
                filteredLibraries.map((library) => (
                  <LibraryCard key={library.id} library={library} />
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  searchBar: {
    marginBottom: 15,
  },
  filterContainer: {
    marginBottom: 10,
  },
  filterChip: {
    marginRight: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
  },
  locationCard: {
    margin: 20,
    marginBottom: 10,
  },
  locationInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    marginLeft: 15,
    flex: 1,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: "500",
  },
  locationCoords: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  retryButton: {
    marginTop: 15,
    alignSelf: "flex-start",
  },
  librariesContainer: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  libraryCard: {
    marginBottom: 15,
  },
  libraryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  libraryInfo: {
    flex: 1,
  },
  libraryName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  libraryMeta: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
  },
  typeChip: {
    marginBottom: 5,
  },
  ratingChip: {
    backgroundColor: "#FEF3C7",
    marginBottom: 5,
  },
  distanceChip: {
    backgroundColor: "#DBEAFE",
    marginBottom: 5,
  },
  statusIndicator: {
    alignItems: "center",
  },
  statusText: {
    fontSize: 12,
    marginTop: 2,
  },
  libraryAddress: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 10,
  },
  libraryDetails: {
    marginBottom: 15,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  detailText: {
    fontSize: 14,
    marginLeft: 8,
  },
  featuresContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    marginBottom: 15,
  },
  featureChip: {
    marginBottom: 5,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 10,
  },
  actionButton: {
    flex: 1,
  },
  emptyCard: {
    marginTop: 20,
  },
  emptyContent: {
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "500",
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: "center",
  },
});

export default LibraryFinderScreen;
