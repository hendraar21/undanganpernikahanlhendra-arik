# Undangan Digital Jawa Klasik Pewayangan

Starter project responsif untuk PC, laptop, tablet, dan HP.

## Struktur
- index.html: struktur website.
- style.css: desain Jawa klasik dan responsive breakpoints.
- script.js: nama tamu, musik, countdown, Maps, salin rekening, demo form.
- assets/: foto, musik, dan QR.

## Menjalankan
1. Ekstrak ZIP.
2. Buka folder dengan Visual Studio Code.
3. Pasang ekstensi Live Server.
4. Klik kanan index.html > Open with Live Server.
5. Tes nama tamu: http://127.0.0.1:5500/?to=Bapak%20Ahmad

## Masukkan aset ke folder assets
foto-utama.jpg, foto-arik.jpg, foto-hendra.jpg, galeri-1.jpg, galeri-2.jpg, galeri-3.jpg, qr-bank.png, music.mp3.

## Ganti data
Di script.js: WEDDING_DATE, MAPS_URL, ACCOUNT_NUMBER.
Di index.html: nama orang tua, jam dan alamat acara, detail bank, serta foto.

## Penting
- RSVP dan buku tamu masih demo, belum menyimpan data.
- Tahap selanjutnya adalah integrasi Supabase dan pengaturan Row Level Security.
- Jangan menaruh Supabase service-role key di JavaScript frontend.
- Nama tamu dari URL hanya personalisasi, bukan autentikasi.
- Gunakan QR resmi dari bank/penyedia pembayaran dan uji sebelum dibagikan.
