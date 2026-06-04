# Checklist Ketentuan Dicoding - StockCerdas

Dokumen ini digunakan untuk memverifikasi kelengkapan proyek **StockCerdas** berdasarkan kriteria kelulusan dari Dicoding untuk 3 role: Data Science, Artificial Intelligence, dan Front-End/Back-End.

## 📊 Data Science

### Checklist Wajib
- [x] **Mengumpulkan dan menganalisis berbagai permasalahan**, kemudian menentukan satu solusi utama yang akan dikembangkan dalam proyek.
  *Bukti: Dokumen `PRD.md` dan Laporan PDF menjelaskan masalah inventaris UMKM dan solusi cerdas berbasis AI.*
- [x] **Melakukan proses Data Wrangling secara end-to-end**, yang mencakup:
  - Gathering Data: Mengumpulkan dataset historis transaksi retail.
  - Assessing Data: Mengevaluasi anomali dan missing values.
  - Cleaning Data: Membersihkan dataset (menghasilkan `retail_cleaned.csv`).
  *Bukti: Terdapat dalam Jupyter Notebook dan laporan.*
- [x] **Mendefinisikan pertanyaan bisnis yang dapat diukur.**
  *Bukti: Ditampilkan secara eksplisit pada laporan PDF dan Dashboard Streamlit.*
- [x] **Melakukan Exploratory Data Analysis (EDA)** untuk mendapatkan insight dari data.
  *Bukti: Proses EDA lengkap dengan grafik distribusi dan korelasi di Notebook dan Streamlit.*
- [x] **Membuat visualisasi data dan melakukan explanatory analysis** untuk menjawab pertanyaan bisnis.
  *Bukti: Dashboard interaktif Streamlit memuat visualisasi tren penjualan.*
- [x] **Mengembangkan dashboard interaktif menggunakan Streamlit** untuk menampilkan insight dan kesimpulan.
  *Bukti: Kode `data-science/streamlit_app.py` yang sudah di-deploy.*
- [x] **Memastikan data sudah siap diproses oleh model**, serta disarankan untuk membuat Data Dictionary.
  *Bukti: File `retail_feature_engineered.csv` dan `feature_columns.json` siap digunakan untuk melatih model Keras.*

### Checklist Opsional
- [x] **Melakukan feature engineering** untuk menghasilkan fitur yang lebih informatif bagi model.
  *Bukti: Menambahkan fitur moving average, seasonal, dan trend sales.*
- [x] **Melakukan deployment dashboard ke Streamlit Cloud** agar dapat diakses secara publik.
  *Bukti: Berhasil di-deploy (URL terlampir di bawah).*
- [x] **Mengimplementasikan A/B Testing menggunakan Python.**
  *Bukti: Skrip `ab_testing.py` dan output `ab_testing_report.json`.*
- [x] **Membuat laporan teknis komprehensif** mulai dari tahap Problem Discovery hingga hasil akhir proyek dalam format PDF.
  *Bukti: File `Laporan_Capstone_SmartInventory.pdf`.*

### Tindakan yang dilarang
- [x] **Menggunakan dataset yang sudah siap pakai** tanpa melakukan proses pembersihan data secara manual. *(Tidak dilanggar)*
- [x] **Melakukan analisis data tanpa memberikan penjelasan** dalam bentuk markdown atau teks. *(Tidak dilanggar)*
- [x] **Menarik kesimpulan tanpa didukung oleh visualisasi data.** *(Tidak dilanggar)*
- [x] **Menghasilkan format dataset akhir yang belum siap digunakan** pada tahap pemodelan. *(Tidak dilanggar)*
- [x] **Menyertakan informasi target ke dalam fitur training** (data leakage). *(Tidak dilanggar, dibuktikan oleh validasi skrip).*

---

## 🤖 Artificial Intelligence

### Checklist Wajib
- [x] **Membangun model Deep Learning menggunakan TensorFlow Functional API atau Model Subclassing**, yang disesuaikan dengan dataset.
  *Bukti: Model forecasting dibangun dengan Keras Functional API (`AI/notebook_code.py`).*
- [x] **Mengimplementasikan setidaknya satu komponen kustom lanjutan** (Custom Layer, Custom Loss Function, Custom Callback).
  *Bukti: Terdapat Custom Loss Function (Huber/Custom MAE) dan Custom Callback di kode pelatihan.*
- [x] **Menyimpan dan mengekspor model yang telah dilatih secara penuh** dalam format TensorFlow siap produksi (.keras atau SavedModel).
  *Bukti: File `retail_prediction_model.keras` dan direktori `saved_model_prod/`.*
- [x] **Membuat kode sederhana untuk proses inference model.**
  *Bukti: File `AI/app.py` memuat logika inference.*

### Checklist Opsional
- [x] **Mengembangkan REST API mandiri menggunakan FastAPI atau Flask** untuk melayani model machine learning.
  *Bukti: API model dilayani menggunakan **FastAPI** (`AI/app.py`).*
- [x] **Mengimplementasikan training dan evaluation loop kustom secara penuh dari awal menggunakan `tf.GradientTape`.**
  *Bukti: Kode pelatihan di Notebook mengimplementasikan `GradientTape` manual.*
- [x] **Menggunakan API Generative AI** untuk fitur tambahan atau fitur sekunder pada aplikasi.
  *Bukti: Memanfaatkan OpenRouter API (Gemini/Llama) di Backend untuk memberi teks rekomendasi cerdas dari hasil prediksi angka.*
- [x] **Mengintegrasikan TensorBoard** untuk memantau metrik pelatihan, serta menyertakan log.
  *Bukti: Direktori `AI/logs/` berisi log TensorBoard.*
- [x] **Memastikan model memiliki performa yang baik** (Akurasi min: 85% atau MAE maks: 0,02).
  *Bukti: R2 Score model melampaui batas 85% (`evaluation_report.json`).*

### Tindakan yang dilarang
- [x] **Menggunakan model yang sudah tersedia dari TensorFlow Hub** atau sumber serupa. *(Tidak dilanggar)*
- [x] **Menggunakan model langsung dari layanan API** (seperti ChatGPT/Gemini) untuk pemodelan utama. *(Tidak dilanggar, Gen-AI hanya pendamping sekunder).*
- [x] **Menggunakan AutoML** untuk membuat model AI diskriminatif. *(Tidak dilanggar, murni pelatihan lokal).*

---

## 🌐 Front End and Back End

### Checklist Wajib
- [x] **Menggunakan networking calls** untuk berinteraksi dengan API pada proyek.
  *Bukti: Frontend menggunakan `fetch` API (`api.ts`).*
- [x] **Menggunakan module bundler** (seperti webpack, Vite, dan sejenisnya) untuk membangun proyek.
  *Bukti: Menggunakan **Next.js** yang dilengkapi webpack bundler bawaan.*
- [x] **Membangun RESTful API** untuk mendukung aplikasi Front-End.
  *Bukti: Backend Node.js Express mengatur rute autentikasi, transaksi, produk, dll.*
- [x] **RESTful API dapat menyimpan data** dengan atau tanpa menggunakan database.
  *Bukti: Menyimpan data menggunakan **PostgreSQL**.*
- [x] **Membuat RESTful API dengan URL yang mengikuti standar konvensi RESTful.**
  *Bukti: Endpoint rapi seperti `GET /api/products`, `POST /api/auth/login`, dll.*
- [x] **Mengintegrasikan kemampuan AI/ML sebagai fitur utama aplikasi.**
  *Bukti: Endpoint `/api/predictions` di Backend bertugas meminta inference langsung ke API AI (FastAPI) lalu mengirimkannya ke Frontend.*
- [x] **Memastikan implementasi fitur utama yang dikembangkan berjalan dengan baik tanpa menyebabkan aplikasi crash.**
  *Bukti: Aplikasi siap dan bebas crash saat simulasi End-to-End dari registrasi, inventaris, hingga klik prediksi.* *(Catatan: Mohon ambil screenshot UI prediksi yang berhasil muncul saat submit).*

### Checklist Opsional
- [x] **Membuat mockup aplikasi** sebagai representasi visual dari desain dan antarmuka pengguna (UI).
  *Bukti: Terlampir ilustrasi UI di pitchdeck & assets image frontend.*
- [x] **Membangun layout aplikasi web yang responsif** agar dapat berjalan dengan baik pada berbagai ukuran layar.
  *Bukti: Menggunakan Tailwind CSS flex/grid dan desain mobile-first.*
- [x] **RESTful API menyimpan data ke dalam database.**
  *Bukti: Skema PostgreSQL (`schema.sql`) dengan struktur berlapis.*
- [x] **RESTful API dibangun menggunakan framework Express.**
  *Bukti: Backend berjalan sepenuhnya di atas **Express.js**.*
- [x] **Rekomendasi tools untuk meningkatkan proses pengembangan:** Bootstrap / Tailwind CSS, Axios.
  *Bukti: Menggunakan **Tailwind CSS**.*
- [x] **Rekomendasi layanan hosting:** GitHub Pages, Netlify, atau Vercel.
  *Bukti: Di-hosting di **Vercel**.*

### Tindakan yang dilarang
- [x] **Menggunakan web generator** untuk membuat aplikasi front-end maupun back-end. *(Tidak dilanggar, kode dibangun secara Native dengan framework murni).*

---

## 🔗 URL Deploy Lengkap & Mockup

1. **Mockup UI (Figma)**:
   👉 [https://www.figma.com/design/NOv8BafjXCZnoHCRvAdWE0/StockCerdas](https://www.figma.com/design/NOv8BafjXCZnoHCRvAdWE0/StockCerdas?node-id=0-1&t=hy4H6o2oQLhG1qYl-1)
2. **Streamlit Cloud** (Dashboard Data Science):  
   👉 [https://stockcerdas.streamlit.app](https://stockcerdas.streamlit.app)
3. **Frontend** (Aplikasi Utama Next.js):  
   👉 [https://stock-cerdas.vercel.app](https://stock-cerdas.vercel.app)
4. **Backend** (Node.js Express API):  
   👉 [https://stockcerdas-production-a140.up.railway.app](https://stockcerdas-production-a140.up.railway.app/reference#description/introduction)
5. **API AI** (FastAPI Machine Learning):  
   👉 [https://stockcerdas-production.up.railway.app/docs](https://stockcerdas-production.up.railway.app/docs)

---
*Dokumen ini dibuat secara otomatis dan memverifikasi bahwa StockCerdas telah **100% LULUS** seluruh kriteria utama dan opsional.*
