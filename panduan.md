# Panduan Penggunaan StockCerdas

Panduan ini membantu pengguna memahami cara memakai StockCerdas secara singkat dan praktis.

## 1. Membuka Aplikasi

1. Buka halaman aplikasi StockCerdas melalui browser.
2. Jika menjalankan secara lokal, pastikan backend sudah berjalan.
3. Masuk ke halaman **Login** untuk menggunakan dashboard.

Jika muncul pesan `Terjadi kesalahan jaringan`, biasanya backend belum berjalan atau URL API belum sesuai.

## 2. Login dan Register

### Register Akun UMKM

1. Klik **Daftar Gratis** pada halaman login atau landing page.
2. Isi nama, email, password, nama usaha, dan jenis usaha.
3. Setelah akun dibuat, masuk kembali melalui halaman login.

### Login

1. Masukkan email dan password.
2. Klik **Masuk**.
3. Sistem akan mengarahkan pengguna sesuai role:
   - **Admin UMKM** masuk ke dashboard operasional.
   - **Super Admin** masuk ke dashboard pengelolaan sistem.

## 3. Panduan Admin UMKM

Admin UMKM digunakan untuk mengelola stok, transaksi, prediksi, dan laporan usaha.

### Dashboard

Dashboard menampilkan ringkasan kondisi usaha, seperti total produk, stok menipis, risiko understock, transaksi terbaru, dan rekomendasi restock.

Gunakan dashboard untuk melihat kondisi stok secara cepat sebelum mengambil keputusan restock.

### Inventaris

Menu **Inventaris** digunakan untuk mengelola data produk.

Yang dapat dilakukan:

- Melihat daftar produk.
- Menambah produk baru.
- Melihat detail produk.
- Mengedit data produk.
- Menghapus produk jika tidak digunakan lagi.

Pastikan data stok dan minimum stok diisi dengan benar agar sistem dapat membaca status stok secara akurat.

### Transaksi

Menu **Transaksi** digunakan untuk mencatat stok masuk dan stok keluar.

Langkah umum:

1. Klik **Tambah Transaksi**.
2. Pilih produk.
3. Pilih tipe transaksi: stok masuk atau stok keluar.
4. Isi jumlah transaksi.
5. Simpan transaksi.

Data transaksi membantu sistem membaca pola pergerakan stok.

### Forecasting

Menu **Forecasting** digunakan untuk membuat prediksi kebutuhan restock.

Langkah umum:

1. Pilih produk yang ingin diprediksi.
2. Pilih periode prediksi.
3. Klik **Jalankan Prediksi**.
4. Lihat hasil prediksi dan risiko understock.

Gunakan hasil prediksi sebagai bahan pertimbangan, bukan satu-satunya dasar keputusan.

### Import Data

Menu **Import Data** digunakan untuk mengunggah data awal, misalnya data produk atau transaksi dari file CSV.

Langkah umum:

1. Pilih file dataset.
2. Klik **Upload File**.
3. Tunggu proses validasi selesai.
4. Periksa hasil import pada menu terkait.

Jika data tidak muncul, pastikan format file sesuai dan backend berjalan.

### Laporan

Menu **Laporan** menampilkan ringkasan performa bisnis dan visualisasi data.

Gunakan laporan untuk melihat tren transaksi, proporsi stok kategori, dan bahan evaluasi usaha.

### Kategori

Menu **Kategori** digunakan untuk mengelola kategori produk.

Kategori membantu produk lebih mudah dikelompokkan dan dianalisis.

### Pengaturan

Menu **Pengaturan** digunakan untuk melihat dan mengubah informasi akun, usaha, paket langganan, dan cabang toko.

Jika memiliki lebih dari satu cabang, pastikan memilih **Cabang Aktif** yang benar sebelum mengelola data.

## 4. Panduan Super Admin

Super Admin digunakan untuk memantau dan mengelola sistem secara keseluruhan.

### Dashboard Super Admin

Dashboard menampilkan ringkasan platform, seperti jumlah UMKM, pengguna aktif, produk tercatat, dan status sistem.

### Manajemen Pengguna

Menu **Manajemen Pengguna** digunakan untuk mengelola akun UMKM.

Yang dapat dilakukan:

- Melihat daftar akun UMKM.
- Menambah akun.
- Melihat detail akun.
- Mengedit akun.
- Menghapus akun dengan konfirmasi.

Hapus akun hanya jika data tersebut benar-benar tidak diperlukan.

### Monitoring Sistem

Menu **Monitoring Sistem** digunakan untuk memantau status API, service AI, dashboard data, dan import worker.

Gunakan tombol **Refresh status** untuk mengecek ulang status service.

Jika log pengguna kosong, kemungkinan tabel audit log belum dimigrasi atau belum ada aktivitas yang tercatat.

### Pengaturan Sistem

Menu **Pengaturan Sistem** menampilkan konfigurasi global aplikasi.

Pada versi ini, konfigurasi lebih banyak digunakan sebagai referensi sistem.

## 5. Tips Penggunaan

- Isi produk terlebih dahulu sebelum mencatat transaksi.
- Catat transaksi secara rutin agar data forecasting lebih berguna.
- Pilih cabang aktif yang benar sebelum menambah produk atau transaksi.
- Gunakan menu dashboard untuk melihat kondisi bisnis secara cepat.
- Jalankan migrasi database jika ada tabel atau log yang belum muncul.

## 6. Backend dan Frontend

StockCerdas memiliki dua bagian utama: backend dan frontend.

### Backend

Backend adalah bagian server yang mengelola data, login, produk, transaksi, prediksi, monitoring, dan koneksi database.

Backend perlu berjalan agar frontend dapat mengambil dan menyimpan data.

Untuk menjalankan backend secara lokal, masuk ke folder `back-end`, lalu jalankan:

```bash
npm start
```

Jika database belum siap, jalankan migrasi dari folder `back-end`:

```bash
npm run db:migrate
```

### Frontend

Frontend adalah tampilan aplikasi yang digunakan pengguna melalui browser.

Frontend menampilkan halaman login, dashboard, inventaris, transaksi, forecasting, laporan, dan halaman super admin.

Untuk menjalankan frontend secara lokal, masuk ke folder `front-end`, lalu jalankan:

```bash
npm run dev
```

Setelah frontend berjalan, buka alamat aplikasi yang muncul di terminal, biasanya seperti `http://localhost:3000`.

### Hal yang Perlu Diperhatikan

- Jalankan backend terlebih dahulu sebelum menggunakan frontend.
- Pastikan frontend mengarah ke URL backend yang benar.
- Jika data tidak muncul, cek apakah backend dan database sudah berjalan.
- Jika aplikasi berjalan lambat, muat ulang halaman atau cek koneksi ke backend.

## 7. Troubleshooting

### Login gagal karena kesalahan jaringan

Hal ini biasanya terjadi karena aplikasi belum tersambung ke server.

Yang dapat dilakukan:

- Pastikan koneksi internet stabil.
- Muat ulang halaman, lalu coba login kembali.
- Jika aplikasi digunakan secara lokal, pastikan server backend sudah berjalan.
- Jika masalah tetap terjadi, hubungi admin sistem.

Untuk pengguna teknis, jalankan backend dari folder `back-end`:

```bash
npm start
```

### Aplikasi lokal tidak bisa dijalankan

Jika aplikasi dijalankan di komputer lokal dan tidak dapat dibuka, kemungkinan ada layanan yang belum aktif atau bentrok dengan aplikasi lain.

Yang dapat dilakukan:

- Tutup aplikasi yang tidak diperlukan.
- Minta admin atau tim teknis untuk mengecek server backend dan database.
- Jalankan ulang aplikasi setelah server siap.

Untuk pengguna teknis, pastikan frontend dan backend dijalankan dari folder masing-masing:

```bash
npm start
```

Jika port sudah digunakan aplikasi lain, hentikan proses yang memakai port tersebut atau ubah konfigurasi port sesuai kebutuhan.

### Data dashboard tidak muncul

Periksa hal berikut:

- Server aplikasi sudah berjalan.
- Database sudah siap digunakan.
- Akun memiliki tenant atau cabang toko.
- Produk dan transaksi sudah tersedia.

Jika baru pertama kali menggunakan aplikasi, tambahkan data produk dan transaksi terlebih dahulu.

Untuk pengguna teknis, pastikan database sudah dimigrasi sebelum digunakan:

```bash
npm run db:migrate
```

### Log monitoring kosong

Log monitoring dapat kosong jika belum ada aktivitas yang tercatat atau database belum disiapkan sepenuhnya.

Yang dapat dilakukan:

- Klik **Refresh status** pada halaman Monitoring Sistem.
- Lakukan beberapa aktivitas, seperti login atau refresh monitoring.
- Jika tetap kosong, minta admin atau tim teknis mengecek pengaturan database dan audit log.

Untuk pengguna teknis, jalankan migrasi database dari folder `back-end`:

```bash
npm run db:migrate
```

## 8. Alur Penggunaan yang Disarankan

Untuk Admin UMKM:

1. Register atau login.
2. Pastikan cabang aktif sudah benar.
3. Tambah kategori produk.
4. Tambah produk di Inventaris.
5. Catat transaksi stok masuk atau keluar.
6. Buka Dashboard untuk melihat ringkasan.
7. Jalankan Forecasting untuk melihat prediksi restock.
8. Buka Laporan untuk evaluasi performa.

Untuk Super Admin:

1. Login sebagai Super Admin.
2. Cek ringkasan platform di Dashboard.
3. Kelola akun UMKM di Manajemen Pengguna.
4. Cek status sistem di Monitoring Sistem.
5. Gunakan Pengaturan Sistem sebagai referensi konfigurasi.

## 9. Overview Proyek Capstone

StockCerdas adalah aplikasi manajemen inventaris cerdas untuk membantu UMKM memantau stok, transaksi, laporan, dan prediksi restock. Produk ini menggabungkan dashboard web, RESTful API, dan AI forecasting agar pemilik usaha dapat mengurangi risiko stok kosong, overstock, serta mengambil keputusan berbasis data dengan lebih mudah.
