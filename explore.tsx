import { FlatList, Image, StyleSheet, Text, View } from "react-native";

import { foods } from "../../data/foods";

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>☕ Cafe & Resto Way</Text>

      <Text style={styles.subtitle}>Today's Recommendation</Text>

      <FlatList
        showsVerticalScrollIndicator={false}
        data={foods}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.badge}>
              <Text style={styles.badgeText}>Chef Choice</Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>

              <Text style={styles.desc}>{item.description}</Text>

              <View style={styles.bottomRow}>
                <Text style={styles.price}>{item.price}</Text>

                <Text style={styles.rating}>⭐ 4.9</Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F3ED",
    padding: 16,
  },

  title: {
    marginTop: 25,
    fontSize: 30,
    fontWeight: "bold",
    color: "#5D4037",
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 25,
    color: "#8D6E63",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#FFFDF9",
    borderRadius: 22,
    marginBottom: 22,
    overflow: "hidden",
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 210,
  },

  badge: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "#6F4E37",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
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
    marginTop: 10,
    color: "#6D4C41",
    lineHeight: 22,
    fontSize: 15,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
  },

  price: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6F4E37",
  },

  rating: {
    fontSize: 17,
    color: "#D4A017",
    fontWeight: "bold",
  },
});
