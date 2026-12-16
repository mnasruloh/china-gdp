# Kekuatan Ekonomi Provinsi China 2011-2023

Dashboard visualisasi data satu halaman yang menampilkan GDP 31 provinsi di China selama 2011 sampai 2023, termasuk pangsa wilayah, peringkat provinsi, dumbbell chart, dan peta pertumbuhan provinsi.

**Penyusun:** Muhamad Nasrulloh (2311102044)

## 1. Judul dan Tujuan

**Judul:** Kekuatan Ekonomi Provinsi China 2011-2023

Tujuan dashboard:

1. Menunjukkan tren total GDP 31 provinsi dari 2011 sampai 2023.
2. Menunjukkan pangsa lima kelompok wilayah geografis pada 2023.
3. Membandingkan GDP sepuluh provinsi terbesar pada 2023.
4. Membandingkan GDP 2011 dan 2023 setiap provinsi lewat dumbbell chart.
5. Memperlihatkan pola pertumbuhan seluruh provinsi melalui peta choropleth.
6. Menyediakan tampilan responsif dengan pilihan bahasa Indonesia, English, dan Chinese.

## 2. Sumber dan Deskripsi Dataset

### Sumber data

| Periode | Sumber | Keterangan |
| --- | --- | --- |
| 2011-2023 | NBS Data Platform, seri revisi setelah Sensus Ekonomi ke-5 | Dikompilasi dari repo [xubodong/ds2026-G1-China_Provincial_Economy](https://github.com/xubodong/ds2026-G1-China_Provincial_Economy) |

Tautan sumber:

- NBS Data Platform: https://data.stats.gov.cn
- Kompilasi data provinsi: https://github.com/xubodong/ds2026-G1-China_Provincial_Economy

### Cakupan data

- Wilayah: 31 provinsi di China, tanpa Hong Kong, Makau, dan Taiwan.
- Periode: 2011 sampai 2023, total 13 tahun.
- Jumlah observasi: 31 provinsi x 13 tahun = 403 baris.
- Metrik: GDP dalam satuan 100 juta yuan, harga berlaku.
- Data 1992-2010 tidak dipakai karena berasal dari vintage sebelum revisi Sensus Ekonomi ke-5.
- Data 2024 dan 2025 tidak dipakai agar seluruh seri berasal dari satu vintage yang sama.

### File data

| File | Isi |
| --- | --- |
| `data/china_gdp_province_2011_2023.csv` | Long format, kolom `province`, `province_cn`, `region`, `year`, `gdp_100m_yuan`, `source`, 403 baris |
| `data/china_gdp_province_2011_2023_wide.csv` | Wide format, kolom `province`, `province_cn`, `region`, `2011` sampai `2023`, 31 baris |
| `data/china-provinces.js` | Batas wilayah peta dalam format GeoJSON lokal |

### Kelompok wilayah

Dashboard memakai lima kelompok wilayah geografis yang ditentukan manual per provinsi. Pengelompokan ini berbeda dari klasifikasi NBS (Four Major Economic Regions) dan dipakai untuk mempermudah perbandingan visual antarwilayah.

| Wilayah | Provinsi |
| --- | --- |
| Timur (5) | Shanghai, Jiangsu, Zhejiang, Fujian, Shandong |
| Selatan (3) | Guangdong, Guangxi, Hainan |
| Tengah (5) | Henan, Hubei, Hunan, Anhui, Jiangxi |
| Utara (8) | Beijing, Tianjin, Hebei, Shanxi, Inner Mongolia, Liaoning, Jilin, Heilongjiang |
| Barat (10) | Chongqing, Sichuan, Guizhou, Yunnan, Tibet, Shaanxi, Gansu, Qinghai, Ningxia, Xinjiang |

### Catatan kualitas data

- Total GDP 31 provinsi pada 2011 adalah 498.639,7 (100 juta yuan) dan pada 2023 adalah 1.283.801,5 (100 juta yuan) atau 128,38 triliun yuan.
- Total GDP 2011 ke 2023 tumbuh sekitar 2,57 kali pada harga berlaku.
- Top 5 provinsi menguasai 39,73% total GDP 31 provinsi pada 2023.
- Top 10 provinsi menguasai 61,09% total GDP 31 provinsi pada 2023.
- Pangsa lima kelompok wilayah 2023: Timur 32,48%, Selatan 13,48%, Tengah 19,40%, Utara 17,38%, dan Barat 17,27%. Pembulatan dapat membuat jumlah tidak tepat 100%.
- Seluruh nilai sudah dicek tanpa sel kosong atau format yang hilang.

## 3. Penjelasan Visualisasi

Berikut tampilan dashboard pada desktop:

![Screenshot dashboard desktop](assets/screenshot-desktop.png)

### 3.1 Tren Total GDP

**Kartu:** Tren Total GDP, 2011-2023.

Area chart menampilkan akumulasi GDP 31 provinsi setiap tahun dalam triliun yuan. Garis biru dengan area bergradasi lembut menegaskan kenaikan volume total, sumbu Y dimulai dari nol, dan tooltip menampilkan total GDP per tahun. Callout di bawah chart menampilkan total 2023 sebesar 128,38 triliun yuan dan kenaikan 2,57 kali sejak 2011.

Insight: total GDP 31 provinsi naik dari 49,86 triliun yuan pada 2011 menjadi 128,38 triliun yuan pada 2023.

### 3.2 Pangsa Wilayah

**Kartu:** Pangsa Wilayah, 2023.

Doughnut chart menunjukkan kontribusi lima kelompok wilayah geografis terhadap total GDP 31 provinsi. Teks di tengah donat menampilkan persentase, nama wilayah, dan total GDP wilayah tersebut dalam triliun yuan. Saat salah satu pecahan donat diklik atau disentuh, teks tengah berubah mengikuti wilayah yang dipilih. Klik di lubang tengah atau di luar pecahan tidak mengubah wilayah.

Daftar di bawah chart memuat nama wilayah dan daftar provinsi yang termasuk di dalamnya. Tooltip donat dinonaktifkan agar tidak menutupi chart atau daftar wilayah.

### 3.3 Top 10 Provinsi Teratas

**Kartu:** Top 10 Provinsi Teratas, 2023.

Bar chart vertikal menampilkan sepuluh provinsi dengan GDP terbesar pada 2023, diurutkan dari yang tertinggi. Warna batang mengikuti wilayah. Nilai GDP ditampilkan di atas tiap batang dan sumbu Y memakai satuan triliun yuan. Label provinsi dibuat datar. Pada layar sempit, nama lengkap tetap ditulis satu baris dan digambar bergantian dua tingkat agar tidak bertumpuk.

Insight: Top 10 menyumbang 61,09% total GDP 31 provinsi. Separuh daftar diisi lima provinsi Timur, yaitu Jiangsu, Shandong, Zhejiang, Fujian, dan Shanghai dengan 32,48%, diikuti Guangdong dari Selatan dengan 10,74%, serta empat provinsi Tengah dan Barat, yaitu Sichuan, Henan, Hubei, dan Hunan dengan 17,87%. Di luar Top 10, 21 provinsi lain berbagi 38,91%.

### 3.4 Ukuran Ekonomi

**Kartu:** Ukuran Ekonomi.

Dumbbell chart menampilkan 31 provinsi, diurutkan berdasarkan GDP 2023. Setiap baris memiliki dua titik, yaitu GDP 2011 dan GDP 2023, yang dihubungkan oleh garis rentang. Warna mengikuti wilayah. Tooltip menampilkan GDP 2011, GDP 2023, dan selisihnya.

Insight: selisih GDP 2011-2023 paling besar ada di Guangdong (+8,39 triliun yuan) dan Jiangsu (+8,12 triliun yuan), sedangkan median kenaikan provinsi 2,09 triliun yuan. Tibet tumbuh 4,08 kali tetapi hanya bertambah 0,19 triliun yuan, sehingga laju pertumbuhan yang tinggi belum tentu menghasilkan kenaikan nominal yang besar.

### 3.5 Peta Pertumbuhan GDP

**Kartu:** Peta Pertumbuhan GDP, 2011 dan 2023.

Peta choropleth menampilkan rasio GDP 2023 terhadap 2011 untuk 31 provinsi. Warna memakai skala berurutan dari krem muda untuk pertumbuhan paling lambat sampai marun tua untuk pertumbuhan paling cepat. Arahkan kursor atau ketuk provinsi untuk melihat nama, wilayah, rasio pertumbuhan, GDP 2011, dan GDP 2023.

Legenda warna berada di bawah peta bersama provinsi dengan pertumbuhan tertinggi dan terendah. Taiwan, Hong Kong, dan Makau ditampilkan abu-abu. Hong Kong dan Makau diperbesar agar mudah diklik dan tampil sebagai dua area abu-abu terpisah tanpa label atau titik tambahan.

Insight: pertumbuhan tercepat terjadi di Tibet sekitar 4,08 kali dan paling lambat di Heilongjiang sekitar 1,63 kali. Kelompok Barat cenderung tumbuh cepat, sedangkan kelompok Utara melambat.

## 4. Teknologi dan Struktur Proyek

- HTML5, CSS3, dan JavaScript ES6.
- Chart.js 4.4.7 untuk area, bar, doughnut, dan dumbbell.
- ECharts 5.6.0 untuk peta choropleth.
- Plus Jakarta Sans dan Remix Icon dimuat lewat CDN.
- Tanpa framework dan tanpa build step sehingga dapat di-deploy sebagai situs statis.

```text
Task-Web-Visualization/
├── index.html
├── styles.css
├── main.js
├── README.md
├── .gitignore
├── assets/
│   └── screenshot-desktop.png
└── data/
    ├── china-provinces.js
    ├── china_gdp_province_2011_2023.csv
    └── china_gdp_province_2011_2023_wide.csv
```

## 5. Deployment

https://china-gdp.vercel.app

## 6. Referensi

- National Bureau of Statistics of China, NBS Data Platform. https://data.stats.gov.cn
- Kompilasi data ekonomi provinsi China 2011-2025. https://github.com/xubodong/ds2026-G1-China_Provincial_Economy
- Chart.js Documentation. https://www.chartjs.org/docs/latest/
- Apache ECharts Documentation. https://echarts.apache.org/en/index.html
- Remix Icon. https://remixicon.com/
- DataV GeoAtlas, batas wilayah administrasi China. https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json
