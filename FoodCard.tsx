import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function FoodCard({ item }: any) {
  return (
    <View style={styles.card}>
      {/* Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>☕ Signature Menu</Text>
      </View>

      {/* Gambar */}
      <Image source={{ uri: item.image }} style={styles.image} />

      {/* Isi */}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>

        <Text numberOfLines={2} style={styles.desc}>
          {item.description}
        </Text>

        <View style={styles.ratingRow}>
          <Text style={styles.rating}>⭐ 4.9</Text>
          <Text style={styles.review}>(245 Reviews)</Text>
        </View>

        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.priceLabel}>Mulai dari</Text>
            <Text style={styles.price}>{item.price}</Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              router.push({
                pathname: "/(protected)/detail",
                params: {
                  name: item.name,
                  price: item.price,
                  image: item.image,
                  description: item.description,
                },
              })
            }
          >
            <Text style={styles.buttonText}>Lihat Detail</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFDF9",
    borderRadius: 22,
    marginVertical: 12,
    overflow: "hidden",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  image: {
    width: "100%",
    height: 210,
    resizeMode: "cover",
  },

  badge: {
    position: "absolute",
    top: 15,
    left: 15,
    zIndex: 2,
    backgroundColor: "#6F4E37",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 30,
  },

  badgeText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 12,
  },

  info: {
    padding: 18,
  },

  name: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#3E2723",
  },

  desc: {
    marginTop: 8,
    color: "#6D4C41",
    lineHeight: 22,
    fontSize: 15,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  rating: {
    color: "#F9A825",
    fontWeight: "bold",
    fontSize: 15,
  },

  review: {
    marginLeft: 8,
    color: "#777",
    fontSize: 13,
  },

  bottomRow: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  priceLabel: {
    color: "#888",
    fontSize: 13,
  },

  price: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  button: {
    backgroundColor: "#6F4E37",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 30,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});
