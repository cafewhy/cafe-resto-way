import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const handleLogout = async () => {
    await SecureStore.deleteItemAsync("token");
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>☀️ Good Morning</Text>
            <Text style={styles.restaurant}>Cafe & Resto Way</Text>
            <Text style={styles.subtitle}>Coffee • Bakery • Restaurant</Text>
          </View>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>☕ Signature Coffee</Text>

            <Text style={styles.bannerText}>
              Buy 2 Latte
              {"\n"}
              Get 1 Croissant
            </Text>

            <Text style={styles.bannerSmall}>
              Promo spesial hari ini • Berlaku sampai pukul 22.00 WIB
            </Text>

            <TouchableOpacity
              style={styles.orderNow}
              onPress={() => router.push("/katalog")}
            >
              <Text style={styles.orderNowText}>Pesan Sekarang</Text>
            </TouchableOpacity>
          </View>

          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
            }}
            style={styles.bannerImage}
          />
        </View>

        {/* Category */}
        <Text style={styles.sectionTitle}>☕ Kategori Menu</Text>

        <View style={styles.categoryRow}>
          <View style={styles.categoryCard}>
            <Text style={styles.icon}>☕</Text>
            <Text style={styles.categoryText}>Coffee</Text>
          </View>

          <View style={styles.categoryCard}>
            <Text style={styles.icon}>🥐</Text>
            <Text style={styles.categoryText}>Bakery</Text>
          </View>

          <View style={styles.categoryCard}>
            <Text style={styles.icon}>🍰</Text>
            <Text style={styles.categoryText}>Dessert</Text>
          </View>

          <View style={styles.categoryCard}>
            <Text style={styles.icon}>🍝</Text>
            <Text style={styles.categoryText}>Pasta</Text>
          </View>
        </View>

        {/* About */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>✨ Welcome to Cafe & Resto Way</Text>

          <Text style={styles.infoText}>
            Nikmati berbagai pilihan kopi premium, latte, pastry, croissant,
            dessert, steak, pasta, hingga menu khas cafe dengan suasana yang
            nyaman untuk berkumpul bersama keluarga, teman, maupun pasangan.
          </Text>
        </View>

        {/* Signature Menu */}
        <View style={styles.specialCard}>
          <Text style={styles.specialTitle}>⭐ Today's Signature</Text>

          <Text style={styles.specialText}>
            Caramel Latte + Butter Croissant
          </Text>

          <Text style={styles.specialPrice}>Mulai Rp 58.000</Text>
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => router.push("/katalog")}
        >
          <Text style={styles.menuText}>☕ Jelajahi Menu Cafe</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F4EE",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
  },

  welcome: {
    fontSize: 15,
    color: "#8D6E63",
  },

  restaurant: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#4E342E",
    marginTop: 5,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#795548",
  },

  logoutBtn: {
    backgroundColor: "#6F4E37",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },

  logoutText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  banner: {
    marginHorizontal: 20,
    backgroundColor: "#6F4E37",
    borderRadius: 22,
    flexDirection: "row",
    padding: 18,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 6,
  },

  bannerTitle: {
    color: "#FFE0B2",
    fontWeight: "bold",
    fontSize: 18,
  },

  bannerText: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 8,
  },

  bannerSmall: {
    color: "#F5F5F5",
    marginTop: 10,
    fontSize: 13,
    lineHeight: 20,
  },

  bannerImage: {
    width: 120,
    height: 120,
    borderRadius: 20,
    marginLeft: 15,
  },

  orderNow: {
    backgroundColor: "#D7B899",
    marginTop: 18,
    paddingVertical: 10,
    borderRadius: 12,
    width: 140,
    alignItems: "center",
  },

  orderNowText: {
    color: "#4E342E",
    fontWeight: "bold",
    fontSize: 15,
  },

  sectionTitle: {
    marginTop: 28,
    marginHorizontal: 20,
    marginBottom: 15,
    fontSize: 22,
    fontWeight: "bold",
    color: "#4E342E",
  },

  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginBottom: 25,
  },

  categoryCard: {
    width: 80,
    height: 95,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 4,
  },

  icon: {
    fontSize: 32,
    marginBottom: 8,
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#5D4037",
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 20,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 4,
  },

  infoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4E342E",
    marginBottom: 10,
  },

  infoText: {
    fontSize: 15,
    color: "#6D4C41",
    lineHeight: 24,
  },

  specialCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#FFF8F0",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E6D5C3",
  },

  specialTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  specialText: {
    marginTop: 8,
    fontSize: 17,
    color: "#5D4037",
  },

  specialPrice: {
    marginTop: 10,
    fontSize: 24,
    fontWeight: "bold",
    color: "#8B4513",
  },

  menuButton: {
    marginHorizontal: 20,
    marginTop: 25,
    backgroundColor: "#4E342E",
    paddingVertical: 18,
    borderRadius: 18,
    marginBottom: 30,
  },

  menuText: {
    color: "#FFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
