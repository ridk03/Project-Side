# Project-Side
Starter project video dan animasi berbasis **Remotion + React + TypeScript**.

## Mulai
Butuh Node.js 22.18+ (Node 24 direkomendasikan), npm, dan Git.

```bash
git clone https://github.com/ridk03/Project-Side.git
cd Project-Side
npm ci
npm run dev
```

Remotion Studio akan terbuka di browser. Pilih **Templates → AnimatedBars**, lalu gunakan tab Props untuk mengubah judul, subjudul, unit, dan lima label serta nilai. Data awal adalah contoh fiktif, bukan data penjualan sebenarnya. Kelima batang disusun sebagai sebuah template berbasis data.

## Render
Video default (1280 × 720, 30 fps, 5,5 detik):
```bash
npm run build
```
Output: `out/animated-bars.mp4`.

Untuk data khusus, salin dan ubah `examples/chart.json`, lalu:
```bash
npx remotion render src/index.ts AnimatedBars out/custom.mp4 --props=examples/chart.json
```
Nilai setiap batang harus bilangan bulat non-negatif, maksimum 999.999.999. Tepat lima batang diperlukan.
Gunakan data fiktif atau data yang memang boleh dipublikasikan; repository ini bersifat publik.

## Pengembangan
- `src/index.ts`: entry point.
- `src/Root.tsx`: registrasi template video.
- `src/AnimatedBars.tsx`: visual dan animasi grafik.
- `src/chart.ts`: skema data, skala, dan format angka.
- `examples/chart.json`: contoh input.
- `tests/chart.test.ts`: pengujian data dan skala.

```bash
npm run check
npm test
```

Tambahkan komposisi baru ke `src/Root.tsx` ketika membuat template animasi lainnya.
