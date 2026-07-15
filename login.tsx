import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { loginUser } from "../services/auth";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const data = await loginUser(username, password);

      await SecureStore.setItemAsync("token", data.accessToken);

      Alert.alert("Login Berhasil", "Selamat datang di Cafe & Resto Way ☕");

      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Login Gagal", "Username atau Password salah.");
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
        }}
        style={styles.logo}
      />

      <Text style={styles.title}>Cafe & Resto Way</Text>

      <Text style={styles.subtitle}>Coffee • Dessert • Restaurant</Text>

      <TextInput
        placeholder="Username"
        placeholderTextColor="#9E8B74"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#9E8B74"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        ☕ Fresh Coffee • Delicious Food • Cozy Place
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F2EC",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  logo: {
    width: 120,
    height: 120,
    alignSelf: "center",
    borderRadius: 60,
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#5D4037",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#8D6E63",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 35,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#D7CCC8",
  },

  button: {
    backgroundColor: "#6F4E37",
    padding: 16,
    borderRadius: 15,
    marginTop: 10,
    elevation: 3,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  footer: {
    marginTop: 35,
    textAlign: "center",
    color: "#8D6E63",
    fontSize: 14,
  },
});
