# 📄 Product Requirements Document (PRD)
## Nexora Studio — Digital Creative Agency Website

---

> **Versi:** 1.0.0
> **Tanggal:** 13 April 2026
> **Status:** Draft
> **Pemilik Produk:** Nexora Studio

---

## 1. Overview

### 1.1 Deskripsi Produk

Nexora Studio adalah company profile website untuk sebuah digital creative agency yang membantu UMKM, personal brand, dan startup naik kelas melalui layanan website development, branding visual, dan strategi digital. Website ini dirancang bukan sekadar "brosur online", melainkan sebagai mesin konversi yang membangun kepercayaan dan menghasilkan leads secara konsisten.

### 1.2 Latar Belakang

Banyak UMKM dan bisnis lokal belum memiliki kehadiran online yang profesional. Nexora Studio hadir untuk menjembatani kebutuhan ini. Namun agar agency sendiri bisa dipercaya klien, mereka membutuhkan website yang:

- Merefleksikan kualitas kerja mereka
- Langsung mengkomunikasikan value proposition
- Mendorong visitor untuk mengambil tindakan (konsultasi / order)

### 1.3 Problem Statement

| Problem | Dampak |
|---|---|
| Visitor tidak langsung paham layanan yang ditawarkan | Bounce rate tinggi |
| Tidak ada bukti sosial yang kuat | Klien ragu untuk menghubungi |
| Proses inquiry yang rumit | Kehilangan leads potensial |
| Tampilan website kurang profesional | Menurunkan kredibilitas agency |

---

## 2. Tujuan & Sasaran

### 2.1 Business Goals

- Membangun **kepercayaan (trust)** calon klien sejak first impression
- Menghasilkan **leads berkualitas** melalui CTA yang strategis
- Mengkomunikasikan **portfolio dan bukti hasil kerja** secara visual
- Mempermudah proses **onboarding klien baru**

### 2.2 Success Metrics (KPI)

| Metrik | Target |
|---|---|
| Bounce Rate | < 45% |
| Avg. Session Duration | > 2 menit |
| Konversi CTA (klik tombol konsultasi) | > 5% dari total visitor |
| Page Load Speed | < 2 detik (LCP) |
| Mobile Usability Score (Lighthouse) | > 90 |

---

## 3. Target Pengguna

### 3.1 User Persona

**Persona 1 — Pemilik UMKM**
- Usia: 28–45 tahun
- Kebutuhan: website toko/cafe/bisnis lokal yang profesional
- Pain point: tidak paham teknologi, butuh yang simple dan cepat

**Persona 2 — Personal Brand / Freelancer**
- Usia: 22–35 tahun
- Kebutuhan: portfolio online yang menarik
- Pain point: tidak punya waktu untuk design sendiri

**Persona 3 — Startup Early-Stage**
- Usia: 25–40 tahun
- Kebutuhan: landing page atau company profile cepat untuk fundraising/pitching
- Pain point: budget terbatas, butuh hasil cepat dan profesional

---

## 4. Scope & Fitur

### 4.1 In Scope

Seluruh halaman dan section utama website Nexora Studio, termasuk animasi, responsivitas, dan integrasi CTA.

### 4.2 Out of Scope

- CMS admin panel untuk klien (fase berikutnya)
- Fitur login / akun user
- Blog / artikel (opsional fase 2)
- Integrasi pembayaran online

---

## 5. Arsitektur Konten & Spesifikasi Section

### 5.1 Hero Section

**Tujuan:** Membuat first impression yang kuat dan mengarahkan visitor ke CTA utama.

| Elemen | Detail |
|---|---|
| Headline | "We Build Websites That Grow Your Business" |
| Subheadline | "Website cepat, modern, dan conversion-focused untuk UMKM, personal brand, dan startup." |
| CTA Primer | Tombol **"Konsultasi Gratis"** → link ke form / WhatsApp |
| CTA Sekunder | Tombol **"Lihat Portfolio"** → scroll ke section Portfolio |
| Visual | Dark gradient background, animated glowing orb, laptop mockup image, floating stats card |

**Floating Stats Card (contoh data):**

- ✅ 120+ Projects Delivered
- ⭐ 4.9/5 Client Rating
- 🚀 3x Avg. Lead Increase

---

### 5.2 About Agency

**Tujuan:** Memperkenalkan identitas dan kredibilitas Nexora Studio.

**Konten yang wajib ada:**

- Deskripsi singkat agency (2–3 kalimat)
- Tahun berdiri
- Total klien yang telah dilayani
- Total project selesai
- Visi & Misi

**Contoh Copy:**

> Nexora Studio adalah digital agency yang fokus membantu bisnis membangun identitas online profesional melalui website modern, branding visual, dan strategi digital. Kami percaya setiap bisnis berhak tampil profesional di dunia digital.

---

### 5.3 Services Section

**Tujuan:** Menjelaskan layanan secara jelas agar klien tahu apa yang bisa dibeli.

Tampilkan dalam format **service cards** dengan layout grid.

| # | Layanan | Icon | Deskripsi Singkat |
|---|---|---|---|
| 1 | Website Development | 🌐 | Website modern, cepat, dan SEO-friendly sesuai kebutuhan bisnis Anda |
| 2 | UI/UX Design | 🎨 | Desain antarmuka intuitif yang membuat pengguna betah dan konversi meningkat |
| 3 | Social Media Design | 📱 | Konten visual media sosial yang konsisten dan on-brand |
| 4 | Video Editing | 🎬 | Editing video profesional untuk konten promosi dan company profile |
| 5 | SEO Optimization | 📈 | Strategi SEO untuk meningkatkan visibilitas di mesin pencari |

Setiap card wajib memiliki:
- Icon representatif
- Judul layanan
- Deskripsi singkat (max 2 kalimat)
- Tombol **"Detail Layanan"** → buka modal atau halaman detail

---

### 5.4 Why Choose Us

**Tujuan:** Membangun kepercayaan dan mematahkan keraguan calon klien.

Tampilkan dalam format **feature grid** atau **icon list**.

| Keunggulan | Deskripsi |
|---|---|
| ⚡ Fast Delivery | Project selesai tepat waktu sesuai deadline yang disepakati |
| 📱 Mobile-First Design | Semua website dioptimalkan untuk pengguna mobile |
| 🔍 SEO Friendly | Struktur website dibangun agar mudah ditemukan di Google |
| 🔄 Unlimited Revision | Revisi tanpa batas sampai Anda puas dengan hasilnya |
| 🛠️ Support After Launch | Dukungan teknis pasca-launch untuk memastikan website berjalan optimal |

---

### 5.5 Portfolio / Case Studies

**Tujuan:** Menampilkan bukti nyata kualitas kerja Nexora Studio.

**Layout:** Bento grid / slider card yang interaktif

| Project | Client | Tools | Hasil |
|---|---|---|---|
| Website Cafe | Kopi Nusantara | React, Tailwind, Framer Motion | Reservasi online naik 60% |
| Company Profile Rental Mobil | Arjuna Rent | WordPress, Elementor | Inquiry WA naik 2x |
| Landing Page Fashion Store | Vogue.id | Next.js, Stripe | Konversi produk naik 40% |
| Portfolio Photographer | Reza Lens Studio | Gatsby, GSAP | Booking foto naik 3x |

**Fitur interaktif yang wajib ada:**

- Hover animation pada card
- Modal detail project (thumbnail, deskripsi lengkap, tools, hasil)
- Filter berdasarkan kategori layanan (opsional)

---

### 5.6 Testimonials

**Tujuan:** Memberikan social proof dari klien nyata.

**Format tampilan:**
- Avatar bulat (foto klien)
- Nama klien + jabatan / nama bisnis
- Rating bintang (1–5)
- Kutipan testimoni
- Auto-sliding carousel (interval 4 detik, pause on hover)

**Contoh data testimoni:**

> "Website kami terlihat jauh lebih profesional dan leads naik 3x dalam 2 bulan."
> — Andi Saputra, Owner Coffee Shop Kopi Nusantara ⭐⭐⭐⭐⭐

> "Proses pengerjaan cepat dan hasilnya melebihi ekspektasi kami."
> — Sinta Dewi, Founder Vogue.id ⭐⭐⭐⭐⭐

> "Tim Nexora sangat responsif dan paham kebutuhan bisnis kami."
> — Reza Firmansyah, Fotografer Profesional ⭐⭐⭐⭐⭐

---

### 5.7 Pricing Packages

**Tujuan:** Transparansi harga untuk mempercepat keputusan pembelian.

| | 🥉 Starter | 🥈 Business | 🥇 Premium |
|---|---|---|---|
| **Harga** | Mulai Rp 1.500.000 | Mulai Rp 3.500.000 | Mulai Rp 7.500.000 |
| Landing Page | ✅ | ✅ | ✅ |
| Jumlah Section | 3 section | Multi-page | Custom |
| Mobile Responsive | ✅ | ✅ | ✅ |
| SEO Basic | ❌ | ✅ | ✅ |
| WhatsApp Integration | ❌ | ✅ | ✅ |
| Custom Animation | ❌ | ❌ | ✅ |
| CMS (Content Manager) | ❌ | ❌ | ✅ |
| Maintenance (3 bulan) | ❌ | ❌ | ✅ |
| **CTA** | Pilih Paket | Pilih Paket | Pilih Paket |

> Semua harga belum termasuk biaya domain & hosting. Konsultasi gratis sebelum order.

---

### 5.8 CTA Closing Section

**Tujuan:** Mendorong visitor yang hampir bounce untuk mengambil tindakan terakhir.

| Elemen | Detail |
|---|---|
| Headline | "Ready to Grow Your Business Digitally?" |
| Subheadline | "Konsultasikan kebutuhan digital Anda sekarang. Gratis, tanpa komitmen." |
| CTA Primer | Tombol besar **"Start Project"** → form inquiry |
| CTA Sekunder | Tombol **"Chat WhatsApp"** → link WA langsung |

---

### 5.9 Footer

**Konten wajib:**

- Logo Nexora Studio
- Tagline singkat
- Quick Links (Home, About, Services, Portfolio, Pricing, Contact)
- Link Social Media (Instagram, LinkedIn, Behance, TikTok)
- Email kontak
- Nomor WhatsApp
- Lokasi / kota operasional
- Copyright notice

---

## 6. Spesifikasi Teknis

### 6.1 Tech Stack

| Kategori | Teknologi |
|---|---|
| Framework | React.js / Next.js |
| Styling | Tailwind CSS |
| Animasi | Framer Motion |
| Scroll Animation | Scroll Reveal / Intersection Observer |
| Deployment | Vercel / Netlify |
| Form Handler | Formspree / EmailJS |
| Analytics | Google Analytics 4 |

### 6.2 Design System

| Elemen | Spesifikasi |
|---|---|
| Color Scheme | Dark mode utama |
| Primary Accent | Neon Blue (`#3B82F6`) |
| Secondary Accent | Purple (`#8B5CF6`) |
| Background | `#0A0A0F` — `#111827` |
| Card Style | Glassmorphism (backdrop-blur, semi-transparent) |
| Typography | Inter / Sora (sans-serif modern) |
| Layout Grid | Bento Grid untuk portfolio section |
| Navbar | Sticky, blur backdrop saat scroll |

### 6.3 Performa & SEO

| Kriteria | Target |
|---|---|
| Lighthouse Performance | > 90 |
| Lighthouse Accessibility | > 85 |
| Lighthouse SEO | > 95 |
| Core Web Vitals (LCP) | < 2.5 detik |
| Core Web Vitals (CLS) | < 0.1 |
| Mobile Responsiveness | Fully responsive (320px – 2560px) |

### 6.4 Browser Support

- Chrome (latest 2 versi)
- Firefox (latest 2 versi)
- Safari (latest 2 versi)
- Edge (latest 2 versi)
- Mobile: iOS Safari, Android Chrome

---

## 7. User Flow

```
[Landing] 
    ↓
[Hero Section] → CTA: Konsultasi Gratis → [Form / WhatsApp]
    ↓
[About] → membangun kepercayaan
    ↓
[Services] → visitor paham layanan → CTA: Detail Layanan
    ↓
[Why Choose Us] → memperkuat keyakinan
    ↓
[Portfolio] → bukti kerja → hover/modal detail project
    ↓
[Testimonials] → social proof
    ↓
[Pricing] → visitor memilih paket → CTA: Pilih Paket
    ↓
[CTA Closing] → final push → Start Project / Chat WA
    ↓
[Footer] → informasi kontak & sosial media
```

---

## 8. Wireframe & Layout Notes

### Urutan Section (Single Page)

```
┌─────────────────────────────┐
│  STICKY NAVBAR              │
├─────────────────────────────┤
│  01. HERO SECTION           │
├─────────────────────────────┤
│  02. ABOUT AGENCY           │
├─────────────────────────────┤
│  03. SERVICES               │
├─────────────────────────────┤
│  04. WHY CHOOSE US          │
├─────────────────────────────┤
│  05. PORTFOLIO / CASE STUDY │
├─────────────────────────────┤
│  06. TESTIMONIALS           │
├─────────────────────────────┤
│  07. PRICING PACKAGES       │
├─────────────────────────────┤
│  08. CTA CLOSING            │
├─────────────────────────────┤
│  09. FOOTER                 │
└─────────────────────────────┘
```

---

## 9. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Animasi berat memperlambat website | Performa buruk di perangkat low-end | Gunakan `will-change`, lazy load animasi, dan reduce-motion media query |
| Konten portfolio belum tersedia saat launch | Section kosong mengurangi kepercayaan | Siapkan minimal 4 dummy/placeholder project realistis |
| Form inquiry tidak terkirim | Kehilangan leads | Testing menyeluruh + fallback ke link WA langsung |
| Gambar tidak dioptimasi | Load time lambat | Gunakan WebP, lazy load, dan next/image |

---

## 10. Timeline Pengerjaan (Estimasi)

| Fase | Aktivitas | Durasi |
|---|---|---|
| **Fase 1** | Riset, wireframe, design system setup | 3 hari |
| **Fase 2** | Development: Hero, About, Services | 4 hari |
| **Fase 3** | Development: Portfolio, Testimonials, Pricing | 4 hari |
| **Fase 4** | Animasi (Framer Motion), responsivitas | 3 hari |
| **Fase 5** | Testing, optimasi performa, SEO | 2 hari |
| **Fase 6** | Deployment & review akhir | 1 hari |
| **Total** | | **~17 hari kerja** |

---

## 11. Acceptance Criteria

Website dinyatakan **siap launch** jika memenuhi semua kriteria berikut:

- [ ] Semua 9 section tampil dengan benar di desktop dan mobile
- [ ] Semua CTA button berfungsi dan mengarah ke tujuan yang benar
- [ ] Lighthouse score Performance ≥ 90, SEO ≥ 95
- [ ] Tidak ada broken link atau error console saat load
- [ ] Form inquiry berhasil terkirim dan ada konfirmasi ke pengguna
- [ ] Animasi berjalan smooth tanpa lag di Chrome mobile
- [ ] Modal portfolio berfungsi (open/close) dengan benar
- [ ] Carousel testimoni berjalan otomatis dan bisa di-pause
- [ ] Sticky navbar berfungsi dengan scroll behavior yang benar
- [ ] Dark mode konsisten di semua section

---

## 12. Lampiran

### Referensi Visual

- [Dribbble — Dark Agency Concepts](https://dribbble.com)
- [Awwwards — Agency Websites](https://awwwards.com)
- [Framer Motion Docs](https://www.framer.com/motion/)

### Glossary

| Istilah | Definisi |
|---|---|
| CTA | Call-to-Action — tombol/link yang mendorong tindakan |
| LCP | Largest Contentful Paint — metrik performa web |
| CLS | Cumulative Layout Shift — metrik stabilitas visual |
| Glassmorphism | Gaya desain dengan efek kaca semi-transparan |
| Bento Grid | Layout grid asimetris bergaya kotak-kotak |
| Conversion | Visitor yang melakukan tindakan yang diinginkan (klik CTA, isi form, dll) |

---

*Dokumen ini bersifat living document dan akan diperbarui sesuai perkembangan proyek.*

**© 2026 Nexora Studio. All Rights Reserved.**