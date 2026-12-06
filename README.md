# USAHA PEMBIBITAN - Aplikasi Android

Aplikasi rekap biaya, penjualan, stok, dan bungkus tanah untuk usaha pembibitan cabe.
Dibungkus menjadi aplikasi Android dengan Capacitor.

## Yang perlu dipasang di komputer
1. Node.js versi 18 atau lebih baru (https://nodejs.org)
2. Android Studio (https://developer.android.com/studio). JDK dan Android SDK ikut terpasang di dalamnya.

## Langkah membuat APK
Buka terminal di folder proyek ini, lalu jalankan satu per satu:

```
npm install
npx cap add android
npm run sync
npm run open
```

Penjelasan:
- `npm install` mengunduh Capacitor dan library Excel.
- `npx cap add android` membuat folder `android/` (cukup sekali).
- `npm run sync` menyalin library Excel ke `www/` lalu menyinkronkan ke proyek Android.
- `npm run open` membuka proyek di Android Studio.

Di Android Studio:
1. Tunggu proses Gradle selesai (bar progres di bawah).
2. Pilih menu **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
3. Klik **locate** pada notifikasi yang muncul. File `app-debug.apk` ada di
   `android/app/build/outputs/apk/debug/`.
4. Kirim APK ke HP, buka, lalu izinkan pemasangan dari sumber tidak dikenal.

Untuk menjalankan langsung di HP lewat kabel: aktifkan Opsi Pengembang dan Debugging USB di HP,
lalu tekan tombol Run (segitiga hijau) di Android Studio.

## Mengubah isi aplikasi
Semua tampilan dan logika ada di satu file: `www/index.html`.
Setelah mengubahnya, jalankan `npm run sync`, lalu bangun ulang APK.

## Simpan ke Google Drive
Tombol **Simpan rekap Excel** dan **Simpan cadangan data** membuka menu bagikan Android.
Pilih **Drive** (Simpan ke Drive) untuk menyimpan file ke Google Drive.
Ini bukan sinkronisasi otomatis, jadi tombolnya perlu diketuk setiap kali menyimpan.

## Memindahkan data dari versi Chrome
Di versi lama (Chrome), tekan **Simpan cadangan data (.json)** dan simpan ke Drive.
Di aplikasi Android, tekan **Buka cadangan dari Drive** lalu pilih file itu.

## Untuk Play Store
Pilih **Build > Generate Signed Bundle / APK**, buat keystore sendiri, dan simpan keystore beserta
passwordnya dengan aman. Tanpa keystore itu aplikasi tidak bisa diperbarui.
Ganti juga `appId` di `capacitor.config.json` (sekarang `com.usaha.pembibitan`) sebelum `npx cap add android`
bila ingin memakai nama paket sendiri.

## Ikon aplikasi (opsional)
Siapkan `resources/icon.png` (1024x1024), lalu jalankan:
```
npx @capacitor/assets generate --android
```
