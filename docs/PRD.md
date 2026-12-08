# PRD Undangan Digital — Intimate Dinner Merchant Lucky Ride BRI RO Semarang

Dec 8, 2026 · @brammy

## Ringkasan Proyek

Undangan digital berbasis web, mobile-first, untuk acara **Intimate Dinner Merchant Lucky Ride Area Regional Office Semarang** milik PT Bank Rakyat Indonesia (Persero) Tbk. Setiap tamu menerima link dengan token unik, sehingga nama dan jabatannya tampil otomatis di undangan.

| Atribut | Keterangan |
| --- | --- |
| Klien | BRI Regional Office Semarang |
| Acara | Malam apresiasi bagi merchant mitra BRI program Lucky Ride |
| Tanggal acara | Senin, 14 Desember 2026, pukul 18.30 WIB – selesai |
| Lokasi | Pandanaran Ballroom Lt. 1, Padma Hotel Semarang |
| Tamu | Merchant mitra BRI dan pejabat internal BRI (contoh: Retail Funding Transaction Head) |
| Bentuk | Satu halaman scroll vertikal, 8 section |

## Tujuan & Ruang Lingkup

Undangan harus siap disebar sebelum 14 Desember 2026, dengan nama tiap tamu tampil benar di link miliknya.

**Tujuan**

1. Menyampaikan undangan resmi yang personal kepada setiap tamu.
2. Memberi semua informasi acara dalam satu link: waktu, tempat, dresscode, rundown, pengisi acara, dan arah lokasi.
3. Membangun antusiasme lewat countdown dan tampilan hadiah Lucky Ride.

**Termasuk (in scope)**

- 8 section sesuai desain (Opening sampai Penutup).
- Nama, jabatan, dan instansi tamu dinamis berdasarkan token unik.
- Countdown otomatis ke waktu acara.
- Peta lokasi dan tombol "Petunjuk Arah" ke Google Maps.
- Daftar tamu dan pembuatan link per tamu (lihat bagian Personalisasi Tamu).

**Tidak termasuk (out of scope)**, kecuali diminta klien:

- RSVP / konfirmasi kehadiran (dikonfirmasi tidak diperlukan).
- Ucapan atau buku tamu.
- Musik latar.
- Check-in QR di lokasi acara.
- Pengiriman undangan otomatis via WhatsApp.

## Pengguna & Alur Tamu

Ada dua pengguna: **tamu** yang membuka undangan dan **admin/panitia** yang menyiapkan daftar tamu dan membagikan link.

**Alur tamu**

1. Tamu menerima link berisi token unik (contoh: `domain.com/?to=AB12CD`).
2. Halaman membuka section Opening dengan judul acara, visual hadiah, dan panah ke bawah.
3. Tamu menekan panah atau scroll; halaman bergulir halus ke section Hero berisi namanya.
4. Tamu terus scroll melewati Event Information, Dress Code + countdown, Rundown, dan Special Performance.
5. Di section Maps, tamu bisa menekan "Petunjuk Arah" untuk membuka Google Maps.
6. Section Penutup menampilkan ucapan terima kasih dan logo BRI.

Jika token tidak valid atau kosong, halaman tetap tampil dengan sapaan umum "Bapak/Ibu Tamu Undangan".

**Alur admin**

1. Admin mengisi daftar tamu (nama, jabatan, instansi).
2. Sistem membuat token unik per tamu.
3. Admin menyalin link per tamu dan mengirimkannya, misalnya lewat WhatsApp.

## Spesifikasi Section

Halaman terdiri dari 8 section berurutan; tiap section setinggi kurang lebih satu layar ponsel.

| No | Section | Isi | Perilaku |
| --- | --- | --- | --- |
| 1 | Opening | Judul "Intimate Dinner Merchant Lucky Ride", subjudul "Area Regional Office Semarang", visual hadiah (motor listrik, skuter, jam tangan, emas, ponsel), teks "INVITATION", tombol panah ke bawah | Panah diklik → scroll halus ke Hero; panah beranimasi naik-turun sebagai petunjuk |
| 2 | Hero | "Kepada Yth. Bapak/Ibu", nama tamu, jabatan, instansi, lalu paragraf sambutan dan nama acara | Nama, jabatan, dan instansi diambil dari token; nama panjang turun baris tanpa terpotong |
| 3 | Event Information | Kartu tanggal dan jam; kartu alamat dengan ikon lokasi | Teks statis |
| 4 | Dress Code + Countdown | Judul "Dress Code", keterangan "Smart Casual", foto referensi (2 wanita, 2 pria), kartu countdown "Menuju Malam Istimewa" | Countdown hari : jam : menit ke 14 Des 2026 18.30 WIB, diperbarui tiap detik/menit; setelah lewat tampil "Acara sedang berlangsung" atau angka 00 |
| 5 | Rundown | Daftar 8 agenda: badge jam + nama agenda | Teks statis; badge terakhir hanya jam mulai (20.55) |
| 6 | Special Performance | Foto guest star dalam bingkai, nama, peran | Foto bisa melewati batas atas bingkai (efek pop-out seperti desain) |
| 7 | Maps | Judul "Temui Kami di", alamat, peta lokasi, tombol "Petunjuk Arah" | Peta menunjuk Padma Hotel Semarang; tombol membuka Google Maps di tab baru / aplikasi |
| 8 | Penutup | Ucapan "Merupakan suatu kehormatan bagi kami..." dan logo BRI | Teks statis |

**Kriteria penerimaan umum**

- [ ] Semua section tampil sesuai urutan dan desain di ponsel (360–430 px), tablet, dan desktop (hingga 1440 px), dengan proporsi tetap rapi.
- [ ] Elemen dekoratif kotak biru di sudut tidak menutupi teks.
- [ ] Animasi masuk (fade/slide) ringan saat section terlihat, tidak mengganggu scroll.
- [ ] Tidak ada teks placeholder atau peta dummy di versi rilis.

## Personalisasi Tamu (Token Unik)

Setiap tamu punya satu token acak yang unik; token itu yang menentukan nama, jabatan, dan instansi di section Hero.

**Data tamu**

| Field | Tipe | Wajib | Contoh |
| --- | --- | --- | --- |
| token | string acak 6–8 karakter, unik | Ya | `AB12CD` |
| nama | teks | Ya | Fransisca Endah Kusumastuti |
| jabatan | teks | Tidak | Retail Funding Transaction Head |
| instansi | teks | Tidak | PT. Bank Rakyat Indonesia, Tbk |
| no\_hp | teks | Tidak | untuk membantu admin mengirim link |
| dibuka\_pada | waktu | Tidak | dicatat saat link pertama dibuka |

**Aturan**

- Format link: `https://<domain>/?to=<token>` atau `https://<domain>/<token>`.
- Token dibuat acak (bukan nomor urut atau nama) agar tamu tidak bisa menebak link tamu lain.
- Token tidak dikenal atau kosong → sapaan umum, tanpa pesan error.
- Jabatan atau instansi kosong → barisnya disembunyikan, tata letak tetap rapi.
- Nama dan data lain di-escape sebelum ditampilkan untuk mencegah injeksi HTML.

**Kebutuhan admin**

- Impor daftar tamu dari CSV/Excel atau Google Sheets.
- Daftar link siap salin per tamu, plus tombol salin pesan WhatsApp berisi link.
- Halaman admin dilindungi login atau kata sandi sederhana.

## Konten Acara

Semua teks di bawah diambil dari desain dan menjadi sumber konten final, kecuali yang ditandai di Pertanyaan Terbuka.

**Waktu & tempat**

- Senin, 14 Desember 2026, pukul 18.30 WIB – selesai.
- Pandanaran Ballroom Lt. 1, Padma Hotel Semarang, Jl. Sultan Agung No.86, Kec. Candisari, Kota Semarang, Jawa Tengah.

**Rundown**

| Waktu (WIB) | Agenda |
| --- | --- |
| 18.00–18.30 | Persiapan Acara & Registrasi |
| 18.30–18.40 | Greeting MC & Food Parade |
| 18.40–19.50 | Makan Malam Bersama |
| 19.50–20.00 | Pembukaan MC |
| 20.00–20.15 | Speech CEO BRI Regional Office Semarang |
| 20.15–20.30 | Kick Off & Reveal Hadiah |
| 20.30–20.55 | Doorprize |
| 20.55 – selesai | Live Music Performance & Closing |

**Dress code:** Smart Casual, dengan 1 gambar referensi (2 wanita, 2 pria).

**Special performance:** Sianne AW, penyanyi.

**Teks sambutan (Hero):** "Dengan hormat, Kami mengundang Bapak/Ibu untuk berkenan hadir pada acara: INTIMATE DINNER MERCHANT LUCKY RIDE AREA REGIONAL OFFICE SEMARANG. Sebuah malam apresiasi bagi para merchant mitra BRI, untuk merayakan kebersamaan dan perjalanan Lucky Ride bersama."

**Teks penutup:** "Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu berkenan hadir. Terima kasih."

## Panduan Visual & Aset

Gaya visual mengikuti identitas BRI: latar putih, aksen biru, dan bingkai bersudut bulat bergradasi biru.

| Elemen | Ketentuan dari desain |
| --- | --- |
| Warna utama | Biru BRI (tua) untuk judul dan teks penting |
| Warna aksen | Biru muda / cyan untuk "INVITATION", jabatan tamu, dan ujung gradasi |
| Latar | Putih |
| Font | Sans-serif bulat (mirip Nunito) untuk teks; sans-serif tebal untuk judul besar |
| Kartu & tombol | Border gradasi biru, sudut bulat, badge jam berbentuk pil gradasi |
| Dekorasi | Kotak outline biru bersudut bulat di sudut kiri atas, kanan atas, kanan tengah, dan kiri bawah tiap section |
| Lebar desain | 390 px (mobile) |

**Aset yang dibutuhkan**

- [x] Visual hadiah Lucky Ride (PNG transparan, resolusi tinggi).
- [x] Foto referensi dress code.
- [x] Foto Sianne AW (latar transparan untuk efek pop-out).
- [x] Logo BRI resmi (SVG/PNG) beserta izin penggunaan dari klien.
- [x] Ikon lokasi dan panah.
- [x] Gambar pratinjau link (Open Graph) untuk tampilan saat dibagikan di WhatsApp.

## Kebutuhan Non-Fungsional & Teknis

Halaman harus cepat dibuka dari link WhatsApp di jaringan seluler.

| Aspek | Kebutuhan |
| --- | --- |
| Perangkat | Mobile-first (360–430 px); di desktop tampil penuh dan proporsional, bukan sekadar kolom ponsel. Breakpoint: tablet ≥ 768 px, desktop ≥ 1024 px, lebar konten maks. ±1200 px di tengah. Tipografi dan jarak membesar bertahap (CSS clamp). Di desktop, section yang cocok tampil 2 kolom (Hero: teks + visual; Event Information: 2 kartu berdampingan; Dress Code: foto + countdown; Maps: alamat + peta). Gambar, foto, dan kotak dekoratif ikut diskalakan, tidak pecah atau terlalu kecil |
| Browser | Chrome Android, Safari iOS, in-app browser WhatsApp/Instagram |
| Performa | Halaman tampil < 3 detik di 4G; gambar WebP terkompresi dan lazy-load |
| Countdown | Dihitung terhadap zona waktu WIB (UTC+7), bukan jam perangkat tamu |
| Peta | Google Maps embed atau gambar statis + link ke Google Maps dengan koordinat Padma Hotel Semarang |
| SEO & pratinjau | Judul, deskripsi, dan gambar Open Graph; halaman tidak diindeks mesin pencari (`noindex`) |
| Hosting | Domain/subdomain HTTPS, misalnya di Vercel |
| Data tamu | Disimpan di database atau Google Sheets; hanya halaman admin yang bisa melihat daftar lengkap |

**Opsi stack (saran):** Next.js + Tailwind CSS, data tamu di Supabase atau Google Sheets, deploy di Vercel.

## Temuan Desain & Pertanyaan Terbuka

Ada empat hal di desain yang perlu dibereskan sebelum rilis, dan beberapa keputusan yang perlu dikonfirmasi klien.

**Temuan dari desain**

- [x] Peta di section Maps masih gambar contoh (area Mexico City); ganti dengan peta Padma Hotel Semarang.
- [x] Jam di Event Information (18.00)
- [x] Kartu tanggal di Event Information punya ruang kosong di atas teks; perlu ikon kalender atau dikecilkan.
- [x] Countdown di desain masih "00 : 00 : 00"; versi rilis menghitung otomatis.

**Pertanyaan untuk klien**

- [ ] Apakah perlu RSVP / konfirmasi kehadiran? Tidak perlu (sudah dikonfirmasi).
- [ ] Perlu musik latar? Jika ya, lagu apa dan apakah ada lisensinya? bisa ditambahkan nanti
- [ ] Berapa jumlah tamu, dan siapa yang menyiapkan daftar nama, jabatan, instansi? jumlah tamu ada 80 orang kurang lebih
- [ ] Domain atau subdomain apa yang dipakai?
- [ ] Apakah link dikirim panitia sendiri, atau perlu fitur kirim massal? nanti dari pihak bri
- [ ] Apakah "Speech CEO BRI Regional Office Semarang" sudah sesuai penyebutan jabatan resmi? buat semua konten dinamis supaya bisa diubah tanpa mengubah kode
- [ ] Kapan batas waktu link harus siap disebar (acara 14 Desember 2026)?
