import { useOrders } from "@/context/OrderContext";
import { router } from "expo-router";

import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PesananScreen() {
  const { orders, finishOrder } = useOrders();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.title}>☕ Pesanan Cafe Saya</Text>

        <Text style={styles.subtitle}>Riwayat pesanan di Cafe & Resto Way</Text>
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}></Text>

          <Text style={styles.empty}>Belum ada pesanan</Text>

          <Text style={styles.emptyDesc}>
            Yuk pilih menu favoritmu terlebih dahulu.
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 30,
          }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.name}>☕ {item.name}</Text>

                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Cafe Way</Text>
                </View>
              </View>

              <Text style={styles.text}>🍽 Jumlah Pesanan : {item.qty}</Text>

              <Text style={styles.text}>💰 Total Pembayaran</Text>

              <Text style={styles.price}>
                Rp {item.total.toLocaleString("id-ID")}
              </Text>

              <View style={styles.statusBox}>
                <Text style={styles.status}>
                  {item.status === "Pesanan Selesai"
                    ? "✅ Pesanan Telah Selesai"
                    : "👨‍🍳 Pesanan Sedang Diproses"}
                </Text>
              </View>

              {item.status !== "Pesanan Selesai" && (
                <TouchableOpacity
                  style={styles.doneButton}
                  onPress={() => finishOrder(item.id)}
                >
                  <Text style={styles.doneText}>
                    ✔ Konfirmasi Pesanan Selesai
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F4EE",
    paddingHorizontal: 18,
  },

  header: {
    marginTop: 55,
    marginBottom: 25,
  },

  back: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#6F4E37",
    marginBottom: 18,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#4E342E",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 8,
    textAlign: "center",
    color: "#8D6E63",
    fontSize: 15,
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    marginTop: 60,
    borderRadius: 22,
    padding: 35,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 5,
  },

  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },

  empty: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#5D4037",
  },

  emptyDesc: {
    marginTop: 10,
    textAlign: "center",
    color: "#8D6E63",
    lineHeight: 22,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 5,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  badge: {
    backgroundColor: "#8D6E63",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 12,
  },

  name: {
    flex: 1,
    fontSize: 22,
    fontWeight: "bold",
    color: "#4E342E",
    marginRight: 10,
  },

  text: {
    marginTop: 8,
    fontSize: 16,
    color: "#6D4C41",
  },

  price: {
    marginTop: 8,
    fontSize: 24,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  statusBox: {
    marginTop: 20,
    backgroundColor: "#EFEBE9",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  status: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#5D4037",
  },

  doneButton: {
    marginTop: 18,
    backgroundColor: "#6F4E37",
    paddingVertical: 15,
    borderRadius: 14,
  },

  doneText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
