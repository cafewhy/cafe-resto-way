import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const cameraRef = useRef<CameraView>(null);

  const [photo, setPhoto] = useState<string | null>(null);

  const [facing, setFacing] = useState<"front" | "back">("back");

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>📷 Izin Kamera</Text>

        <Text style={styles.text}>
          Cafe & Resto Way memerlukan akses kamera untuk mengambil foto makanan
          atau bukti pesanan Anda.
        </Text>

        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Izinkan Kamera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (cameraRef.current) {
      const result = await cameraRef.current.takePictureAsync();

      if (result?.uri) {
        setPhoto(result.uri);
      }
    }
  };

  const changeCamera = () => {
    setFacing(facing === "back" ? "front" : "back");
  };

  if (photo) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>☕ Foto Berhasil Diambil</Text>

        <Text style={styles.subtitle}>
          Terima kasih telah mengabadikan momen di Cafe & Resto Way.
        </Text>

        <Image
          source={{
            uri: photo,
          }}
          style={styles.preview}
        />

        <TouchableOpacity style={styles.button} onPress={() => setPhoto(null)}>
          <Text style={styles.buttonText}>📸 Ambil Lagi</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>☕ Selesai</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />

      <View style={styles.menu}>
        <TouchableOpacity style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonText}>📸 Ambil Foto</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={changeCamera}>
          <Text style={styles.buttonText}>🔄 Ganti Kamera</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>← Kembali</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F3ED",
    justifyContent: "center",
    alignItems: "center",
  },

  camera: {
    flex: 1,
    width: "100%",
  },

  menu: {
    position: "absolute",
    bottom: 30,
    width: "90%",
    gap: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#5D4037",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#8D6E63",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 25,
    lineHeight: 22,
  },

  text: {
    textAlign: "center",
    fontSize: 16,
    color: "#6D4C41",
    marginHorizontal: 25,
    marginBottom: 25,
    lineHeight: 24,
  },

  preview: {
    width: 320,
    height: 420,
    borderRadius: 20,
    marginBottom: 25,
    borderWidth: 2,
    borderColor: "#D7CCC8",
  },

  button: {
    backgroundColor: "#6F4E37",
    paddingVertical: 16,
    borderRadius: 15,
    elevation: 4,
  },

  secondaryButton: {
    backgroundColor: "#8D6E63",
    paddingVertical: 16,
    borderRadius: 15,
    elevation: 4,
  },

  closeButton: {
    backgroundColor: "#3E2723",
    paddingVertical: 16,
    borderRadius: 15,
    elevation: 4,
  },

  buttonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
