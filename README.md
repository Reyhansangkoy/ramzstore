# RAMZSTORE Portfolio

Next.js + TypeScript + Tailwind CSS. Berjalan di Vercel (ada API route untuk form kontak).

## Jalankan di komputer
Butuh Node.js 20.9 atau lebih baru.

    npm install
    npm run dev        # buka http://localhost:3000
    npm run build

## Ubah isi website
Semua teks, kontak, dan project ada di `src/data/site.ts`.
- WhatsApp: isi `whatsapp`, contoh format `62` diikuti nomor tanpa angka 0 di depan.
- Screenshot: taruh di `public/projects/`, lalu isi `image: "/projects/nama.png"`.
- Teknologi, status, dan link demo/repo tiap project: isi `technologies`, `status`, `link`.
- Domain lain atau layanan form: salin `.env.example` ke `.env.local`.

Setelah diubah, jalankan `npm run build` lagi dan upload ulang.

## Form kontak
Form mengirim ke `/api/contact`, lalu email dikirim lewat Resend ke `CONTACT_TO_EMAIL`.
1. Daftar di resend.com (pakai email tujuan, reyeuy75@gmail.com), buat API key.
2. Di Vercel: Settings > Environment Variables, isi `RESEND_API_KEY` (lihat `.env.example`), lalu Redeploy.
3. Tes kirim satu pesan dari website.
Catatan: sebelum domain diverifikasi di Resend, pengirim `onboarding@resend.dev` hanya bisa mengirim ke email akun Resend kamu.
Spam ditahan dengan honeypot, validasi server, dan batas 5 kiriman per 10 menit per IP.

## Deploy (Vercel)
Website ini tidak lagi static export, jadi tidak bisa diupload ke cPanel biasa.
1. Upload source code ke repository GitHub.
2. Di Vercel: Add New > Project > pilih repository > Deploy.
3. Isi Environment Variables (lihat `.env.example`), lalu Redeploy.
4. Settings > Domains: tambahkan domain, ikuti instruksi DNS.
