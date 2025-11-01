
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
