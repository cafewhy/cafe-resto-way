# ☕ Cafe & Resto Way

Cafe & Resto Way merupakan aplikasi mobile berbasis **React Native Expo** yang digunakan untuk pemesanan makanan dan minuman pada cafe & resto.

Aplikasi ini menyediakan katalog menu, detail pesanan, autentikasi pengguna, fitur kamera sebagai bukti penerimaan pesanan, serta maps untuk menampilkan lokasi restoran.

---

## Fitur Aplikasi

### 1. Katalog Makanan

- Menampilkan daftar menu makanan dan minuman.
- Menggunakan komponen:
  - View
  - Text
  - Image

- Tampilan menggunakan Flexbox agar responsif pada berbagai ukuran layar Android.
- Data menu menggunakan Mock Data.

Menu tersedia:

- Coffee
- Latte
- Cappuccino
- Croissant
- Cake
- Sandwich
- Spaghetti
- French Fries
- Burger
- Pasta
- Dessert

---

### 2. Detail Pesanan

- Menampilkan detail makanan yang dipilih.
- Pengguna dapat mengatur jumlah pesanan dan melihat total harga.
- Halaman detail hanya dapat diakses setelah login.

---

### 3. Authentication

- Menggunakan JWT (JSON Web Token).
- Token disimpan menggunakan Secure Storage.
- Digunakan untuk melindungi halaman yang membutuhkan autentikasi.

---

### 4. Camera

- Digunakan untuk mengambil foto sebagai bukti penerimaan pesanan.
- Pengguna dapat mengambil dan melihat hasil foto.

---

### 5. Maps

- Menampilkan lokasi restoran menggunakan peta.
- Menampilkan marker lokasi cafe.

---

## 🛠 Teknologi

- React Native
- Expo
- Expo Router
- TypeScript
- Expo Camera
- Expo Location
- React Native Maps
- Secure Store

---

## Cara Menjalankan

Install dependency:

```bash
npm install
```

Jalankan aplikasi:

```bash
npx expo start
```

Kemudian scan QR Code menggunakan aplikasi Expo Go atau jalankan melalui Android Emulator.

---

## Struktur Folder

```
app
 ├── (tabs)
 │   ├── index.tsx
 │   ├── katalog.tsx
 │   ├── pesanan.tsx
 │   ├── explore.tsx
 │   ├── camera.tsx
 │   └── maps.tsx
 │
 ├── (protected)
 │   └── detail.tsx
 │
 └── login.tsx

components
 └── FoodCard.tsx

data
 └── foods.ts

context
 └── OrderContext.tsx
```

---

## Analisis Singkat

### Flexbox

Flexbox digunakan untuk mengatur tata letak komponen agar gambar dan informasi makanan tersusun rapi serta dapat menyesuaikan ukuran layar perangkat Android.

Penggunaan ukuran proporsional seperti `flex` membuat tampilan lebih fleksibel dan responsif.

### JWT Authentication

- Stateful Authentication menyimpan session pengguna pada server.
- Stateless Authentication menggunakan token JWT tanpa menyimpan session pada server.

JWT dipilih karena lebih cocok untuk aplikasi mobile, ringan, aman, dan mudah digunakan dalam komunikasi API.

---

## 👨‍💻 Project

**Nama Aplikasi:** Cafe & Resto Way
**Tema:** Coffee Shop & Restaurant
**Framework:** React Native Expo
