# Aplikasi Motion

Animasi judul berdurasi 4 detik (1280 × 720, 60 fps) dengan orbit berwarna dan teks yang dapat diubah. Proyek ini memakai dependensi Remotion dari Project-Side.

Jalankan dari direktori utama repositori dengan Node.js 24. Jika dependensi belum terpasang, jalankan `npm ci` terlebih dahulu.

```sh
npx remotion studio aplikasi-motion/index.tsx --port=3001
```

Pilih komposisi **Intro** dan buka **Props** untuk mencoba judul dan subjudul. Untuk menyimpan teks sebagai pilihan bawaan, ubah `defaultProps` di `aplikasi-motion/index.tsx`.

Render video MP4 dengan teks bawaan dari direktori utama.

```sh
npx remotion render aplikasi-motion/index.tsx Intro out/intro.mp4
```

Di lingkungan cloud ini, tambahkan `--browser-executable=/usr/bin/chromium --concurrency=2` pada perintah render untuk memakai Chromium yang tersedia.
