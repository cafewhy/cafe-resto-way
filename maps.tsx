import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import MapView, { Marker } from "react-native-maps";

export default function MapsScreen() {
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    const permission = await Location.requestForegroundPermissionsAsync();

    if (permission.status !== "granted") {
      return;
    }

    const current = await Location.getCurrentPositionAsync({});

    setLocation({
      latitude: current.coords.latitude,
      longitude: current.coords.longitude,
    });
  };

  if (!location) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#6F4E37" />

        <Text style={styles.loadingText}>
          Mencari lokasi Cafe & Resto Way...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <Text style={styles.title}>📍 Cafe & Resto Way</Text>

        <Text style={styles.subtitle}>
          Temukan lokasi cafe terdekat dan nikmati pengalaman terbaik bersama
          kami.
        </Text>
      </View>

      {/* MAP */}

      <MapView
        style={styles.map}
        showsUserLocation
        showsMyLocationButton
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{
            latitude: -6.2267,
            longitude: 106.5337,
          }}
          title="Cafe & Resto Way"
          description="Cabang Utama"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F3ED",
  },

  header: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 18,
    backgroundColor: "#6F4E37",
  },

  title: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#F5E6D3",
    marginTop: 8,
    lineHeight: 22,
    fontSize: 15,
  },

  map: {
    flex: 1,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F3ED",
  },

  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: "#6F4E37",
    fontWeight: "600",
  },
});
