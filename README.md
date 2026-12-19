# Catatan Keuangan - SakuCatat

Aplikasi pencatatan keuangan harian yang ringkas, offline-first, dan tanpa ribet.

## Fitur

- **5 Mode Tampilan**: Harian, Kalender, Mingguan, Bulanan, Tahunan
- **Entri Ganda**: Akun & Transfer antar akun
- **Lampiran Kwitansi**: Foto struk dengan kompresi otomatis
- **Filter Efektif**: 3 Tab (Pemasukan, Pengeluaran, Akun) + filter lanjutan
- **Grafik**: Statistik Kategori (Pie + Bar) dan Grafik Aset (Line + Bar)
- **Backup & Restore**: Cadangan JSON, Impor JSON, Buka Google Drive
- **Pengingat Pemasukan**: Otomatis muncul tanggal 1-5 awal bulan
- **Mulai Baru**: Kosongkan transaksi, reset saldo ke awal
- **Tema Emerald**: Dark/Light mode, rounded-2xl, 100% offline (localStorage)
- **Siap APK**: Capacitor integration dengan Share + Filesystem plugin

## Struktur Folder

```
Catatan Keuangan - SakuCatat/
├── www/
│   ├── index.html        # Aplikasi utama (single file)
│   ├── manifest.json     # PWA manifest
│   ├── icon-192.png      # Ikon 192x192
│   └── icon-512.png      # Ikon 512x512
├── capacitor.config.ts   # Konfigurasi Capacitor
├── package.json
└── .gitignore
```

## Menjalankan di Browser

Buka file `www/index.html` langsung di browser, atau jalankan local server:

```bash
cd "Catatan Keuangan - SakuCatat"
npx serve www
```

## Build APK (Capacitor)

### Prasyarat
- [Node.js](https://nodejs.org/) 18+
- [Android Studio](https://developer.android.com/studio) (termasuk Android SDK & JDK)

### Langkah Build

```bash
# 1. Install dependencies
npm install

# 2. Inisialisasi platform Android (sekali saja)
npx cap init "Catatan Keuangan - SakuCatat" com.sakucatat.app --web-dir=www
npx cap add android

# 3. Sync setiap kali index.html berubah
npx cap sync android

# 4. Buka di Android Studio
npx cap open android
```

Di Android Studio:
1. Tunggu Gradle Sync selesai
2. **Build → Build Bundle(s) / APK(s) → Build APK(s)**
3. File APK: `android/app/build/outputs/apk/debug/app-debug.apk`

### Signed APK/AAB untuk Play Store
**Build → Generate Signed Bundle / APK...** → buat Keystore baru.

## Build APK via GitHub Actions

Workflow `.github/workflows/build-apk.yml` otomatis build APK setiap push ke `main`/`master` atau via `workflow_dispatch` (manual trigger).

### Cara Pakai
1. Push proyek ke GitHub
2. Buka tab **Actions** di repo
3. Jalankan workflow "Build APK" manually, atau biarkan otomatis saat push
4. Download APK dari **Artifacts** atau **Releases**

### Build Release (Signed APK/AAB)
Untuk build release yang signed, set GitHub Secrets berikut:

| Secret | Deskripsi |
|--------|-----------|
| `KEYSTORE_BASE64` | File `.keystore` atau `.jks` dalam base64 |
| `KEYSTORE_PASSWORD` | Password keystore |
| `KEY_ALIAS` | Alias key |
| `KEY_PASSWORD` | Password key |

Generate keystore lokal:
```bash
keytool -genkey -v -keystore sakucatat-release.keystore -alias sakucatat -keyalg RSA -keysize 2048 -validity 10000
```
Encode ke base64 untuk GitHub Secret:
```bash
base64 -w 0 sakucatat-release.keystore
```

Tanpa secrets di atas, workflow hanya build **debug APK** (cukup untuk tes di HP sendiri).

## Catatan

- Setiap mengubah `www/index.html`, jalankan `npx cap sync android` sebelum build ulang
- Fitur Cadangkan JSON di APK otomatis memunculkan menu Share Android (Simpan ke Drive, WhatsApp, dll)
- Data tersimpan di localStorage perangkat, tidak dikirim ke server
