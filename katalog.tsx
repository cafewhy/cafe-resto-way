import { router } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import FoodCard from "../../components/FoodCard";
import { foods } from "../../data/foods";

export default function KatalogScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Kembali</Text>
        </TouchableOpacity>

        <View style={styles.logoBox}>
          <Text style={styles.logo}>☕</Text>
        </View>
      </View>

      {/* Title */}

      <Text style={styles.title}>Cafe & Resto Way</Text>

      <Text style={styles.subtitle}>
        Fresh Coffee • Homemade Food • Premium Dessert
      </Text>

      {/* Banner */}

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Today's Special</Text>

        <Text style={styles.bannerText}>
          Nikmati menu pilihan chef dengan cita rasa terbaik.
        </Text>
      </View>

      {/* List Menu */}

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <FoodCard item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F3ED",
    paddingHorizontal: 18,
  },

  header: {
    marginTop: 55,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  back: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  logoBox: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    fontSize: 22,
    color: "#FFF",
  },

  title: {
    marginTop: 20,
    fontSize: 30,
    fontWeight: "bold",
    color: "#3E2723",
  },

  subtitle: {
    marginTop: 8,
    color: "#8D6E63",
    fontSize: 15,
    marginBottom: 22,
  },

  banner: {
    backgroundColor: "#6F4E37",
    borderRadius: 20,
    padding: 20,
    marginBottom: 22,
  },

  bannerTitle: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
  },

  bannerText: {
    marginTop: 8,
    color: "#F5E6D3",
    lineHeight: 22,
    fontSize: 15,
  },
});
