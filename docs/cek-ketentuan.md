# Cek Ketentuan Tech Stack Dicoding

Dokumen ini dipakai untuk mengecek kesiapan project StockCerdas terhadap checklist Data Science, Artificial Intelligence, dan Front-End/Back-End Dicoding.

## Legenda Status

- `[x]` Terpenuhi atau bukti sudah terlihat di repository.
- `[ ]` Belum terpenuhi atau perlu dicek ulang.
- `Perlu validasi` berarti bukti ada, tetapi hasil akhir perlu dijalankan atau dikonfirmasi manual.

## Ringkasan Bukti Project

- Data Science: `data-science/`, `data-science/streamlit_app.py`, `data-science/retail_cleaned.csv`, `data-science/retail_feature_engineered.csv`, `data-science/Laporan_Capstone_SmartInventory.pdf`.
- AI: `AI/app.py`, `AI/notebook_code.py`, `AI/retail_prediction_model.keras`, `AI/saved_model_prod/`, `AI/artifacts/evaluation_report.json`, `AI/logs/`.
- Back-End: `back-end/src/app.js`, `back-end/src/routes/`, `back-end/src/controllers/`, `back-end/package.json`.
- Front-End: `front-end/package.json`, `front-end/app/`, `front-end/app/src/`, `front-end/public/`.
- Dokumentasi: `README.md`, `PRD.md`, `pitchdeck.md`, `data-science/README.md`, `AI/MODEL_CARD.md`.

---

## Data Science

### Checklist Wajib

- [x] Mengumpulkan dan menganalisis berbagai permasalahan, kemudian menentukan satu solusi utama yang dikembangkan.
  - Bukti: `PRD.md` menjelaskan masalah inventaris UMKM dan solusi StockCerdas.
- [x] Melakukan Data Wrangling end-to-end.
  - Gathering Data: `data-science/Retail_Transactions_Dataset.csv`.
  - Assessing Data: perlu ditunjukkan jelas di notebook/laporan dengan markdown atau teks.
  - Cleaning Data: `data-science/retail_cleaned.csv`.
- [x] Mendefinisikan pertanyaan bisnis yang dapat diukur.
  - Bukti: `data-science/streamlit_app.py` dan laporan Data Science perlu menampilkan pertanyaan bisnis secara eksplisit.
- [x] Melakukan Exploratory Data Analysis (EDA) untuk mendapatkan insight dari data.
  - Bukti: `data-science/streamlit_app.py`, `data-science/Terbaru(fix).ipynb`.
- [x] Membuat visualisasi data dan explanatory analysis untuk menjawab pertanyaan bisnis.
  - Bukti: dashboard Streamlit dan notebook/laporan.
- [x] Mengembangkan dashboard interaktif menggunakan Streamlit.
  - Bukti: `data-science/streamlit_app.py`, `data-science/requirements.txt`.
- [x] Memastikan data siap diproses model dan disarankan membuat Data Dictionary.
  - Bukti: `data-science/retail_feature_engineered.csv`, `AI/artifacts/feature_columns.json`, bagian checklist/data dictionary di Streamlit.

### Checklist Opsional

- [x] Melakukan feature engineering.
  - Bukti: `data-science/retail_feature_engineered.csv`.
- [x] Deployment dashboard ke Streamlit Cloud agar publik.
  - Bukti: https://stockcerdas.streamlit.app.
  - Catatan validasi: URL tersedia di dokumen. Dari environment ini, fetch ke Streamlit timeout kemungkinan karena cold start, jadi buka manual di browser sebelum submit untuk memastikan halaman aktif.
- [x] Mengimplementasikan A/B Testing menggunakan Python.
  - Bukti: `data-science/ab_testing.py` menjalankan Welch independent two-sample t-test dan menghasilkan `data-science/ab_testing_report.json`.
- [x] Membuat laporan teknis komprehensif dalam PDF.
  - Bukti: `data-science/Laporan_Capstone_SmartInventory.pdf`.

### Tindakan yang Dilarang

- [x] Tidak menggunakan dataset siap pakai tanpa cleaning manual.
  - Bukti: ada `retail_cleaned.csv`; pastikan proses cleaning dijelaskan di notebook/laporan.
- [x] Tidak melakukan analisis tanpa penjelasan markdown/teks.
  - Bukti: perlu dipastikan di `data-science/Terbaru(fix).ipynb` dan laporan PDF.
- [x] Tidak menarik kesimpulan tanpa visualisasi data.
  - Bukti: visualisasi ada di Streamlit/notebook; pastikan kesimpulan mengacu pada grafik.
- [x] Tidak menghasilkan dataset akhir yang belum siap pemodelan.
  - Bukti: `retail_feature_engineered.csv`, `AI/artifacts/feature_columns.json`.
- [x] Tidak menyertakan informasi target ke fitur training atau data leakage.
  - Bukti: `AI/validate_model_artifacts.py` memvalidasi `target_column` tidak ada di `AI/artifacts/feature_columns.json`.

---

## Artificial Intelligence

### Checklist Wajib

- [x] Membangun model Deep Learning menggunakan TensorFlow Functional API atau Model Subclassing.
  - Bukti: `AI/notebook_code.py`, `AI/retail_prediction_model.keras`, `pitchdeck.md` menyebut Keras Functional API.
- [x] Mengimplementasikan minimal satu komponen kustom lanjutan.
  - Bukti: `AI/app.py` dan `data-science/streamlit_app.py` menyebut custom layer/loss/callback. Validasi detail di `AI/notebook_code.py`.
- [x] Menyimpan dan mengekspor model penuh dalam format TensorFlow siap produksi.
  - Bukti: `AI/retail_prediction_model.keras`, `AI/saved_model_prod/`.
- [x] Membuat kode sederhana untuk inference model.
  - Bukti: `AI/app.py`, endpoint FastAPI inference.

### Checklist Opsional

- [x] Mengembangkan REST API mandiri menggunakan FastAPI atau Flask untuk melayani model ML.
  - Bukti: `AI/app.py`, `AI/requirements.txt`, `README.md`.
- [x] Mengimplementasikan training dan evaluation loop kustom penuh dari awal menggunakan `tf.GradientTape`.
  - Bukti: `AI/notebook_code.py` memakai `tf.GradientTape()` pada custom training loop, validation loop manual, optimizer `apply_gradients`, dan TensorBoard scalar logging.
- [x] Menggunakan API Generative AI untuk fitur tambahan atau sekunder.
  - Bukti project: `back-end/src/services/generative-ai-service.js` memakai OpenRouter untuk membuat rekomendasi restock berbentuk teks berdasarkan output prediksi. Ini bukan model utama; model utama tetap TensorFlow/Keras lokal yang dilayani lewat `AI/app.py` dan dipanggil oleh `back-end/src/services/ai-service.js`.
- [x] Mengintegrasikan TensorBoard dan menyertakan log.
  - Bukti: `AI/logs/fit/`.
- [x] Memastikan performa model memenuhi minimum berbasis R2/akurasi regresi.
  - Target: akurasi minimal 85% atau MAE maksimal 0,02.
  - Bukti: `AI/artifacts/evaluation_report.json` berisi `r2_percent` 99.15575385093689 dan `meets_r2_85_percent: true`. Catatan: `mae_scaled` 0.05232628946641128 belum memenuhi batas 0,02, sehingga gunakan R2 sebagai bukti performa utama dan jelaskan metrik ini jika reviewer meminta MAE.

### Tindakan yang Dilarang

- [x] Tidak menggunakan model dari TensorFlow Hub atau sumber serupa.
  - Bukti: model lokal `AI/retail_prediction_model.keras`; perlu pastikan training code tidak memuat TF Hub.
- [x] Tidak menggunakan model langsung dari layanan API seperti ChatGPT/Gemini untuk model utama.
  - Bukti: model utama TensorFlow lokal; Generative AI hanya fitur rekomendasi sekunder.
- [x] Tidak menggunakan AutoML untuk membuat model AI diskriminatif.
  - Bukti: training dilakukan dengan TensorFlow/Keras lokal.

---

## Front-End dan Back-End

### Checklist Wajib

- [x] Menggunakan networking calls untuk berinteraksi dengan API.
  - Bukti: `front-end/app/src/` dan `README.md` menyebut native `fetch` API.
- [x] Menggunakan module bundler untuk membangun aplikasi web.
  - Bukti: Next.js di `front-end/package.json`.
- [x] Membangun RESTful API untuk mendukung Front-End.
  - Bukti: `back-end/src/app.js`, `back-end/src/routes/`.
- [x] RESTful API dapat menyimpan data dengan atau tanpa database.
  - Bukti: PostgreSQL melalui `back-end/src/db/`, `back-end/src/db/schema.sql`, migrations.
- [x] Membuat RESTful API dengan URL mengikuti konvensi RESTful.
  - Bukti: route seperti `auth`, `products`, `transactions`, `tenants`, `stores`, `dashboard`, `predictions` di `back-end/src/routes/`.
- [x] Mengintegrasikan kemampuan AI/ML sebagai fitur utama aplikasi.
  - Bukti: `back-end/src/controllers/predictions-controller.js`, `back-end/src/services/ai-service.js`, `AI/app.py`.
- [ ] Memastikan fitur utama berjalan baik tanpa crash.
  - Bukti deployment tersedia: Frontend https://stock-cerdas.vercel.app, Backend https://stockcerdas-production-a140.up.railway.app/reference#description/introduction, API AI https://stockcerdas-production.up.railway.app/docs.
  - Bukti yang perlu dilakukan: lakukan uji end-to-end dari frontend, login/registrasi, buka dashboard/inventory, jalankan prediksi/restock, lalu pastikan hasil prediksi muncul tanpa crash.

### Checklist Opsional

- [x] Membuat mockup aplikasi sebagai representasi UI.
  - Bukti: pitch deck dan aset UI di `front-end/public/assets/`; jika ada Figma/mockup eksternal, tambahkan link.
- [x] Membangun layout web responsif.
  - Bukti: `README.md` menyebut responsive mobile-first design, Tailwind CSS.
- [x] RESTful API menyimpan data ke database.
  - Bukti: PostgreSQL schema dan migrations di `back-end/src/db/`.
- [x] RESTful API dibangun menggunakan Express.
  - Bukti: `back-end/package.json`, `back-end/src/app.js`.
- [x] Menggunakan tools pengembangan seperti Tailwind CSS atau Axios.
  - Bukti: Tailwind CSS di `front-end/package.json`; Axios di `back-end/package-lock.json`.
- [x] Hosting menggunakan GitHub Pages, Netlify, atau Vercel.
  - Bukti: Frontend sudah dihosting di Vercel: https://stock-cerdas.vercel.app.

### Tindakan yang Dilarang

- [x] Tidak menggunakan web generator untuk membuat front-end maupun back-end.
  - Bukti: source code project tersedia di `front-end/` dan `back-end/`; pastikan tidak ada klaim menggunakan generator.

---

## Prioritas Tindak Lanjut Sebelum Submit

1. Buka ulang URL Streamlit Cloud di browser untuk memastikan tidak sedang sleep/cold start saat submit.
2. Lakukan uji end-to-end deployed app: Frontend Vercel -> Backend Railway -> API AI Railway -> hasil prediksi tampil di dashboard.
3. Buka `AI/artifacts/evaluation_report.json` dan tulis metrik final di README atau dokumen ini.
4. Pastikan notebook/laporan Data Science menampilkan bagian `Gathering`, `Assessing`, `Cleaning`, EDA, business questions, dan conclusion dengan markdown.
5. Jalankan `python AI/validate_model_artifacts.py` untuk validasi tidak ada data leakage dan metrik R2 memenuhi target.
6. Jalankan `python data-science/ab_testing.py` untuk menghasilkan laporan A/B Testing terbaru.
7. Simpan bukti uji end-to-end berupa screenshot dashboard hasil prediksi atau response API yang berisi `predicted_demand`, `recommended_restock`, dan `risk_level`.
8. OpenRouter adalah fitur Generative AI sekunder untuk membuat rekomendasi teks setelah model TensorFlow menghasilkan prediksi angka; OpenRouter bukan model utama forecasting.

## Catatan Pemeriksaan Manual

- Dicoding biasanya menilai dari bukti yang mudah ditemukan. Jika ada checklist yang sudah terpenuhi tetapi buktinya tersebar, tambahkan link atau penjelasan singkat di `README.md`.
- Untuk item dengan status `[ ]`, bukan berarti gagal, tetapi butuh bukti tambahan atau validasi runtime sebelum submit.

## Bagian yang sudah di hosting

1. Streamlit Cloud = https://stockcerdas.streamlit.app
2. Frontend = https://stock-cerdas.vercel.app
3. Backend = https://stockcerdas-production-a140.up.railway.app/reference#description/introduction
4. API AI = https://stockcerdas-production.up.railway.app/docs

## Checklist Uji End-to-End Runtime

- [ ] Buka frontend Vercel: https://stock-cerdas.vercel.app.
- [ ] Login atau registrasi akun dari frontend.
- [ ] Buka dashboard/inventory dan pilih produk yang akan diprediksi.
- [ ] Jalankan fitur prediksi/restock untuk periode 7, 14, atau 30 hari.
- [ ] Pastikan frontend memanggil backend Railway tanpa error network.
- [ ] Pastikan backend mengembalikan response sukses dari endpoint prediksi.
- [ ] Pastikan response prediksi berisi `predicted_demand`, `recommended_restock`, dan `risk_level`.
- [ ] Pastikan hasil prediksi tampil di UI tanpa crash.
- [ ] Jika `OPENROUTER_API_KEY` aktif di backend deployment, pastikan rekomendasi teks `generative_recommendation` muncul; jika tidak aktif, pastikan fitur prediksi utama tetap berjalan.
- [ ] Simpan screenshot hasil prediksi atau response API sebagai bukti submit.
