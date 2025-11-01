## Deskripsi
Sistem pemesanan tiket bus sederhana dengan 3 role: Customer, Admin, Checker.
Customer tidak memiliki dashboard, hanya bisa memesan tiket dan fitur terkait.

## Fitur
- Register & Login (Customer/Admin/Checker)
- Pemesanan Tiket (Customer)
- Upload Bukti Pembayaran
- Konfirmasi Pembayaran (Admin)
- Cek Penumpang (Checker)
- Master Jadwal (Admin)
- Cetak Surat Jalan (Admin)
- Lihat Surat Jalan (Admin)
- Laporan Tiket (Admin)
- Profil Customer
- Register User (Admin Only)
- Download Invoice (Customer)

## Teknologi
- Next.js (App Router)
- Tailwind CSS
- Prisma ORM
- PostgreSQL (Neon - Online)
- bcryptjs (untuk hashing password)
- lucide-react (ikon)
- pdf-lib (untuk generate invoice PDF)

## Prasyarat
Sebelum menjalankan proyek ini, pastikan sudah menginstal:
- [Node.js](https://nodejs.org/) (versi 18 ke atas)
- [npm](https://www.npmjs.com/) atau [yarn](https://yarnpkg.com/)
- Akses ke database PostgreSQL (misalnya dari [Neon](https://neon.tech/))

## Cara Menjalankan Proyek

### 1. Clone Repository
```bash
git clone <URL_REPOSITORY_KAMU>

2. install dependencies
    npm install

profile
Qwen3-Coder 5:12 pm

Baik, sekarang kita masuk ke tahap akhir: mengupload ke GitHub dan menyediakan dokumentasi lengkap agar pemberi tugas bisa menjalankan proyek kamu dengan mudah. 
 
✅ 1. File-file yang TIDAK BOLEH Di-Commit ke GitHub 

Kamu harus menyembunyikan file-file sensitif dan file hasil build agar tidak diunggah ke GitHub. 
A. File .gitignore 

Buat file .gitignore di root direktori proyek kamu (ticket-system-modern/.gitignore): 
gitignore
 
 
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
# Dependencies
node_modules/

# Environment variables
.env.local
.env

# Build outputs
.next/
dist/
out/

# OS generated files
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Database
*.db
*.db-journal

# Coverage directory used by tools like istanbul
coverage/
*.lcov

# Temporary folders
tmp/
temp/
 
 

File ini akan mencegah: 

    Folder node_modules di-commit.
    File .env.local (yang berisi kredensial database) di-commit.
    Folder .next (hasil build Next.js) di-commit.
    File database lokal (jika ada) di-commit.
     

 
✅ 2. File .env.example 

Karena .env.local tidak akan di-commit, kamu harus menyediakan file template untuk orang lain agar tahu variabel apa saja yang perlu diisi. 

Buat file .env.example di root: 
env
 
 
1
DATABASE_URL="postgresql://user:password@localhost:5432/ticket_system"
 
 

    Catatan: Ganti user, password, localhost, 5432, dan ticket_system dengan placeholder jika kamu mau, misalnya: 
    env
     

     
    1
    DATABASE_URL="postgresql://your_user:your_password@your_host:your_port/your_db_name"
     
     
     

File ini akan di-commit, dan nanti pemberi tugas akan tahu bahwa mereka perlu: 

    Buat file .env.local.
    Isi dengan DATABASE_URL mereka sendiri.
     

 
✅ 3. Commit dan Push ke GitHub 

Pastikan kamu berada di root direktori proyek kamu (ticket-system-modern). 
bash
 
 
1
2
3
4
5
6
git init
git add .
git commit -m "Initial commit: Complete ticket system with all features"
git remote add origin <URL_REPOSITORY_KAMU>
git branch -M main
git push -u origin main
 
 
 
✅ 4. Buat README.md yang Lengkap 

File README.md adalah manual book untuk pemberi tugas. Mereka harus bisa mengerti dan menjalankan proyek kamu hanya dari bacaan ini. 

Berikut adalah contoh README.md yang lengkap dan profesional: 
 
README.md 
markdown
 
 
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
⌄
⌄
⌄
⌄
⌄
⌄
⌄
⌄
⌄
# Sistem Pemesanan Tiket Bus - PT. Four Best Synergy

## Deskripsi
Sistem pemesanan tiket bus sederhana dengan 3 role: Customer, Admin, Checker.
Customer tidak memiliki dashboard, hanya bisa memesan tiket dan fitur terkait.

## Fitur
- Register & Login (Customer/Admin/Checker)
- Pemesanan Tiket (Customer)
- Upload Bukti Pembayaran
- Konfirmasi Pembayaran (Admin)
- Cek Penumpang (Checker)
- Master Jadwal (Admin)
- Cetak Surat Jalan (Admin)
- Lihat Surat Jalan (Admin)
- Laporan Tiket (Admin)
- Profil Customer
- Register User (Admin Only)
- Download Invoice (Customer)

## Teknologi
- Next.js (App Router)
- Tailwind CSS
- Prisma ORM
- PostgreSQL (Neon - Online)
- bcryptjs (untuk hashing password)
- lucide-react (ikon)
- pdf-lib (untuk generate invoice PDF)

## Prasyarat
Sebelum menjalankan proyek ini, pastikan kamu sudah menginstal:
- [Node.js](https://nodejs.org/) (versi 18 ke atas)
- [npm](https://www.npmjs.com/) atau [yarn](https://yarnpkg.com/)
- Akses ke database PostgreSQL (misalnya dari [Neon](https://neon.tech/))

## Cara Menjalankan Proyek

### 1. Clone Repository
```bash
git clone <URL_REPOSITORY_KAMU>
cd ticket-system-modern
 
 
2. Install Dependencies 
    npm install
 
3. Setup Database 
    Buat akun di Neon.
    Buat project baru, dan salin connection string.
    masukan DATABASE_URL="postgresql://<user>:<password>@ep-xxx.us-east-1.aws.neon.tech/dbname?sslmode=require" di .env

4. Generate dan Push Schema ke Database
    npx prisma db push

5. Jalankan Aplikasi
    npm run dev

6. buat user admin di https://console.neon.tech
    Pilih project kamu.
    Klik tab SQL Editor.
    Jalankan query berikut (ganti hash dan data sesuai kebutuhan kamu):
    
    INSERT INTO "User" (name, email, password, role, "createdAt", "updatedAt")
    VALUES (
    'Admin User',
    'admin@example.com',
    '$2a$10$vDtCxgJ4DIZ1itAAq6NDledE8Ew0u.P0lqWx3HrXE9Lr47pi/TLgC', -- Ganti dengan hash kamu
    'admin',
    NOW(),
    NOW()
    );