# Website Pendaftaran Kegiatan Mahasiswa

## Identitas Mahasiswa
- Nama: Robin Gunawan
- NIM: 241091700543
- Nomor absensi: 20 (Dua puluh)
- Tema: Website Pendaftaran Kegiatan Mahasiswa

## Deskripsi
CampusAct adalah website demo untuk menampilkan informasi kegiatan mahasiswa, persyaratan, jadwal, serta formulir pendaftaran peserta. Website dibuat responsif agar dapat digunakan melalui komputer maupun smartphone.

## Fitur
- Halaman utama dan navigasi ke bagian kegiatan, cara daftar, dan formulir.
- Daftar kegiatan dimuat dari file JSON menggunakan AJAX (jQuery `$.ajax`).
- Filter kegiatan berdasarkan kategori.
- Formulir pendaftaran dengan validasi nama, NIM, email, program studi, pilihan kegiatan, dan persetujuan.
- Notifikasi keberhasilan dan kesalahan.
- Menambah data pendaftar dan menghapus data pendaftar.
- Data pendaftar disimpan pada `localStorage` browser.
- Tampilan responsif dan menu navigasi untuk perangkat mobile.

## Teknologi
- HTML5 untuk struktur halaman.
- CSS3 untuk desain dan responsive layout.
- JavaScript untuk logika aplikasi.
- DOM dan Event Handling untuk interaksi halaman.
- jQuery 3.7.1 untuk manipulasi elemen, event, animasi, dan AJAX.
- JSON sebagai sumber data kegiatan.
- `localStorage` untuk penyimpanan data pendaftar pada browser.

## Cara Menjalankan
1. Unduh atau clone repository.
2. Buka folder project di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi **Live Server**.
4. Alternatif: jalankan server lokal dari folder project dengan Python:
   ```bash
   python -m http.server 8000
   ```
   Kemudian buka `http://localhost:8000`.
5. Pastikan perangkat terhubung ke internet untuk memuat library jQuery dari CDN.

## Struktur Folder
```text
website-pendaftaran-kegiatan-mahasiswa/
├── index.html
├── README.md
├── assets/
│   ├── style.css
│   └── script.js
└── data/
    └── kegiatan.json
```

## Screenshot
Tambahkan screenshot website setelah project dijalankan:
- `assets/beranda.jpg`
- `assets/daftar kegiatan.jpg`
- `assets/cara daftar.jpg`
- `assets/pendaftaran.jpg`

## Video Tutorial
Tautan video demonstrasi dan penjelasan kode: (https://drive.google.com/file/d/1BdrcGvyoOYreu4h5i_gdjFYtZ5uepZ8e/view?usp=sharing)
