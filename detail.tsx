import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useOrders } from "@/context/OrderContext";

export default function DetailScreen() {
  const { name, price, image, description } = useLocalSearchParams();

  const { addOrder } = useOrders();

  const [qty, setQty] = useState(1);
  const [ordered, setOrdered] = useState(false);

  const numericPrice = Number(String(price).replace(/[^\d]/g, "")) || 0;

  const total = numericPrice * qty;

  const handleOrder = () => {
    addOrder({
      id: Date.now().toString(),
      name: String(name),
      qty: qty,
      total: total,
      status: "Sedang Disiapkan",
    });

    Alert.alert(
      "Pesanan Berhasil",
      "Terima kasih telah memesan di Cafe & Resto Way ☕",
      [
        {
          text: "OK",
          onPress: () => setOrdered(true),
        },
      ],
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Kembali</Text>
        </TouchableOpacity>
      </View>

      {/* Cover Menu */}

      <Image
        source={{
          uri: image as string,
        }}
        style={styles.image}
      />

      {!ordered ? (
        <>
          <View style={styles.card}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>☕ Chef Recommendation</Text>
            </View>

            <Text style={styles.name}>{name}</Text>

            <Text style={styles.rating}>⭐ 4.9 (245 Reviews)</Text>

            <Text style={styles.desc}>{description}</Text>

            <Text style={styles.price}>{price}</Text>

            <Text style={styles.sectionTitle}>Jumlah Pesanan</Text>

            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => qty > 1 && setQty(qty - 1)}
              >
                <Text style={styles.qtyText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qtyNumber}>{qty}</Text>

              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => setQty(qty + 1)}
              >
                <Text style={styles.qtyText}>＋</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.totalCard}>
              <Text style={styles.totalLabel}>Total Pembayaran</Text>

              <Text style={styles.total}>
                Rp {total.toLocaleString("id-ID")}
              </Text>
            </View>
          </View>

          {/* Camera */}

          <TouchableOpacity
            style={styles.cameraButton}
            onPress={() => router.push("/camera")}
          >
            <Text style={styles.buttonText}>📷 Ambil Foto Bukti</Text>
          </TouchableOpacity>

          {/* Order */}

          <TouchableOpacity style={styles.orderButton} onPress={handleOrder}>
            <Text style={styles.buttonText}>☕ Pesan Menu</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.successCard}>
          <Text style={styles.check}>☕</Text>

          <Text style={styles.successTitle}>Order Confirmed</Text>

          <Text style={styles.successDesc}>
            Terima kasih telah memilih
            {"\n"}
            Cafe & Resto Way
          </Text>

          <Image
            source={{
              uri: image as string,
            }}
            style={styles.successImage}
          />

          <Text style={styles.foodName}>{name}</Text>

          <Text style={styles.foodInfo}>Quantity : {qty}</Text>

          <Text style={styles.foodInfo}>
            Total : Rp {total.toLocaleString("id-ID")}
          </Text>

          <View style={styles.statusBox}>
            <Text style={styles.status}>👨‍🍳 Menu sedang disiapkan</Text>

            <Text style={styles.estimation}>
              Estimasi penyajian
              {"\n"}
              15 - 20 Menit
            </Text>
          </View>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text style={styles.buttonText}>🏠 Kembali ke Beranda</Text>
          </TouchableOpacity>
        </View>
      )}

      <View
        style={{
          height: 40,
        }}
      />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F3ED",
  },

  header: {
    marginTop: 50,
    marginHorizontal: 20,
    marginBottom: 15,
  },

  back: {
    fontSize: 18,
    fontWeight: "700",
    color: "#6F4E37",
  },

  image: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },

  card: {
    backgroundColor: "#FFFDF9",
    marginHorizontal: 20,
    marginTop: -25,
    borderRadius: 25,
    padding: 22,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#6F4E37",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 30,
    marginBottom: 15,
  },

  badgeText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 12,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#3E2723",
  },

  rating: {
    marginTop: 8,
    color: "#D4A017",
    fontWeight: "600",
    fontSize: 15,
  },

  desc: {
    marginTop: 15,
    fontSize: 15,
    lineHeight: 24,
    color: "#6D4C41",
  },

  price: {
    marginTop: 18,
    fontSize: 30,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  sectionTitle: {
    marginTop: 25,
    marginBottom: 15,
    fontSize: 18,
    fontWeight: "bold",
    color: "#3E2723",
  },

  qtyRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  qtyButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },

  qtyText: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  qtyNumber: {
    marginHorizontal: 30,
    fontSize: 24,
    fontWeight: "bold",
    color: "#3E2723",
  },

  totalCard: {
    backgroundColor: "#EFE6DB",
    marginTop: 25,
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
  },

  totalLabel: {
    color: "#7B5E57",
    fontSize: 14,
  },

  total: {
    marginTop: 6,
    fontSize: 28,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  cameraButton: {
    backgroundColor: "#8D6E63",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 17,
    borderRadius: 14,
    elevation: 3,
  },

  orderButton: {
    backgroundColor: "#6F4E37",
    marginHorizontal: 20,
    marginTop: 15,
    padding: 17,
    borderRadius: 14,
    elevation: 3,
    marginBottom: 25,
  },

  buttonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 17,
  },

  successCard: {
    backgroundColor: "#FFFDF9",
    margin: 20,
    borderRadius: 25,
    padding: 28,
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  check: {
    fontSize: 70,
  },

  successTitle: {
    marginTop: 10,
    fontSize: 30,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  successDesc: {
    marginTop: 12,
    textAlign: "center",
    color: "#666",
    lineHeight: 24,
    fontSize: 16,
  },

  successImage: {
    width: 190,
    height: 190,
    borderRadius: 20,
    marginTop: 25,
  },

  foodName: {
    marginTop: 18,
    fontSize: 24,
    fontWeight: "bold",
    color: "#3E2723",
  },

  foodInfo: {
    marginTop: 10,
    fontSize: 17,
    color: "#555",
  },

  statusBox: {
    width: "100%",
    marginTop: 25,
    backgroundColor: "#F3ECE3",
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
  },

  status: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  estimation: {
    marginTop: 10,
    textAlign: "center",
    color: "#777",
    fontSize: 15,
    lineHeight: 22,
  },

  homeButton: {
    width: "100%",
    backgroundColor: "#6F4E37",
    marginTop: 30,
    padding: 17,
    borderRadius: 15,
  },
});
