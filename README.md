# snovelab-business-profile

Situs publik SnoveLab (Vue 3 + Vuetify + Firebase). Isi halaman dibaca dari Firestore dan dikelola lewat dashboard admin.

```
snovelab-business-profile        → situs publik (repo ini)  http://localhost:3000
snovelab-business-profile-admin  → dashboard admin          http://localhost:3001
server-snovelab-business         → Firebase Emulator        http://127.0.0.1:4000
```

## Menjalankan

```bash
# 1. Backend (terminal 1)
cd ../server-snovelab-business
npm install
npm run emulators          # biarkan tetap berjalan
npm run seed               # terminal lain, cukup sekali

# 2. Situs publik (terminal 2)
cd ../snovelab-business-profile
npm install
npm run dev                # http://localhost:3000

# 3. Admin (terminal 3)
cd ../snovelab-business-profile-admin
npm install
npm run dev                # http://localhost:3001  (admin@snovelab.com / admin123)
```

## Halaman

| URL           | Isi                                                                |
|---------------|--------------------------------------------------------------------|
| `/`           | Landing page: hero + statistik, ringkasan layanan, detail tiap layanan (3D Printing, IoT, Web), lokasi + peta |
| `/blog`, `/blog/:slug` | Artikel bergaya Medium: feed + tab topik + pencarian + sidebar; halaman baca 680px dengan font serif, waktu baca, progres baca, tombol bagikan, dan artikel lainnya |
| `/changelog`  | Catatan versi                                                      |
| `/privacy`, `/terms` | Halaman legal                                               |

Bahasa (ID/EN) dipilih lewat tombol di navbar dan diingat di browser.

## Struktur

```
src/
  composables/  useSettings (settings/homepage), useTheme (color scheme → CSS variables),
                useLocale (ID/EN), useContent (blog, changelog, pages)
  components/   AppNavbar, AppFooter, HeroSection, StatsSection, ServiceSection, FindUsSection, ...
  pages/        Home, BlogList, BlogDetail, Changelog, StaticPage, NotFound
static/         aset statis (favicon)
```

Warna situs diatur admin di `settings/homepage.colorScheme` (pilih salah satu dari 4 tema atau atur sendiri), lalu diterapkan sebagai CSS variable `--theme-*` (polanya sama dengan proyek Marnov). Bila navbar berwarna terang, situs otomatis memakai `brand.logoOnLightUrl`.

Tata letak responsif untuk HP (< 600px), tablet (600–959px), dan laptop/desktop (≥ 960px). Animasi muncul saat scroll dimatikan otomatis bila pengguna memilih *reduce motion*.

## Build produksi

Salin `.env.example` menjadi `.env.local`, isi kunci Firebase, lalu jalankan `npm run build`. Hasilnya ada di `dist/`. Karena ini SPA, server hosting harus mengarahkan semua path ke `index.html`.

> Situs Hugo lama masih utuh di branch `main`.
