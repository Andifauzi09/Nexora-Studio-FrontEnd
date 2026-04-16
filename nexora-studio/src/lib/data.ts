export const services = [
  {
    id: 1,
    icon: "🌐",
    title: "Website Development",
    description: "Website modern, cepat, dan SEO-friendly sesuai kebutuhan bisnis Anda dengan teknologi terbaru.",
  },
  {
    id: 2,
    icon: "🎨",
    title: "UI/UX Design",
    description: "Desain antarmuka intuitif yang membuat pengguna betah dan konversi meningkat.",
  },
  {
    id: 3,
    icon: "📱",
    title: "Social Media Design",
    description: "Konten visual media sosial yang konsisten dan on-brand untuk membangun identitas digital.",
  },
  {
    id: 4,
    icon: "🎬",
    title: "Video Editing",
    description: "Editing video profesional untuk konten promosi dan company profile yang menarik.",
  },
  {
    id: 5,
    icon: "📈",
    title: "SEO Optimization",
    description: "Strategi SEO untuk meningkatkan visibilitas di mesin pencarian dan organic traffic.",
  },
];

export const whyChooseUs = [
  {
    icon: "⚡",
    title: "Fast Delivery",
    description: "Project selesai tepat waktu sesuai deadline yang disepakati",
  },
  {
    icon: "📱",
    title: "Mobile-First Design",
    description: "Semua website dioptimalkan untuk pengguna mobile",
  },
  {
    icon: "🔍",
    title: "SEO Friendly",
    description: "Struktur website dibangun agar mudah ditemukan di Google",
  },
  {
    icon: "🔄",
    title: "Unlimited Revision",
    description: "Revisi tanpa batas sampai Anda puas dengan hasilnya",
  },
  {
    icon: "🛠️",
    title: "Support After Launch",
    description: "Dukungan teknis pasca-launch untuk memastikan website berjalan optimal",
  },
];

export const portfolio = [
  {
    id: 1,
    title: "Kopi Nusantara",
    category: "Website Development",
    client: "Kopi Nusantara",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    tools: ["React", "Tailwind", "Framer Motion"],
    result: "Reservasi online naik 60%",
    description: "Website cafe dengan sistem reservasi online yang memungkinkan pelanggan memesan meja secara real-time.",
  },
  {
    id: 2,
    title: "Arjuna Rent Car",
    category: "Website Development",
    client: "Arjuna Rent",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
    tools: ["WordPress", "Elementor"],
    result: "Inquiry WA naik 2x",
    description: "Company profile rental mobil dengan sistem booking dan integrasi WhatsApp untuk inquiry.",
  },
  {
    id: 3,
    title: "Vogue.id Fashion Store",
    category: "E-Commerce",
    client: "Vogue.id",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    tools: ["Next.js", "Stripe"],
    result: "Konversi produk naik 40%",
    description: "E-commerce fashion dengan checkout yang smooth dan integrasi payment gateway.",
  },
  {
    id: 4,
    title: "Reza Lens Studio",
    category: "Portfolio",
    client: "Reza Lens Studio",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    tools: ["Gatsby", "GSAP"],
    result: "Booking foto naik 3x",
    description: "Portfolio photography dengan gallery interaktif dan sistem booking langsung.",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Andi Saputra",
    role: "Owner Coffee Shop Kopi Nusantara",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    rating: 5,
    text: "Website kami terlihat jauh lebih profesional dan leads naik 3x dalam 2 bulan. Tim Nexora sangat memahami kebutuhan bisnis kami.",
  },
  {
    id: 2,
    name: "Sinta Dewi",
    role: "Founder Vogue.id",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
    text: "Proses pengerjaan cepat dan hasilnya melebihi ekspektasi kami. Sangat recommend!",
  },
  {
    id: 3,
    name: "Reza Firmansyah",
    role: "Fotografer Profesional",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    rating: 5,
    text: "Tim Nexora sangat responsif dan paham kebutuhan bisnis kami. Portfolio saya sekarang lebih menarik dan profesional.",
  },
  {
    id: 4,
    name: "Diana Putri",
    role: "Owner Borneo Batik",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    rating: 5,
    text: "Berkat website baru dari Nexora, penjualan online kami meningkat drastis. Sangat puas dengan hasilnya!",
  },
];

export const pricing = [
  {
    name: "Starter",
    price: "Mulai Rp 1.500.000",
    description: "Cocok untuk bisnis yang baru memulai",
    features: [
      { text: "Landing Page", included: true },
      { text: "3 Section", included: true },
      { text: "Mobile Responsive", included: true },
      { text: "SEO Basic", included: false },
      { text: "WhatsApp Integration", included: false },
      { text: "Custom Animation", included: false },
      { text: "CMS (Content Manager)", included: false },
      { text: "Maintenance (3 bulan)", included: false },
    ],
    cta: "Pilih Paket",
    popular: false,
  },
  {
    name: "Business",
    price: "Mulai Rp 3.500.000",
    description: "Solusi lengkap untuk bisnis berkembang",
    features: [
      { text: "Multi-page Website", included: true },
      { text: "Unlimited Section", included: true },
      { text: "Mobile Responsive", included: true },
      { text: "SEO Basic", included: true },
      { text: "WhatsApp Integration", included: true },
      { text: "Custom Animation", included: false },
      { text: "CMS (Content Manager)", included: false },
      { text: "Maintenance (3 bulan)", included: false },
    ],
    cta: "Pilih Paket",
    popular: true,
  },
  {
    name: "Premium",
    price: "Mulai Rp 7.500.000",
    description: "Solusi lengkap dengan fitur premium",
    features: [
      { text: "Custom Website", included: true },
      { text: "Unlimited Section", included: true },
      { text: "Mobile Responsive", included: true },
      { text: "SEO Advanced", included: true },
      { text: "WhatsApp Integration", included: true },
      { text: "Custom Animation", included: true },
      { text: "CMS (Content Manager)", included: true },
      { text: "Maintenance (3 bulan)", included: true },
    ],
    cta: "Pilih Paket",
    popular: false,
  },
];

export const stats = [
  { value: "120+", label: "Projects Delivered" },
  { value: "4.9/5", label: "Client Rating" },
  { value: "3x", label: "Avg. Lead Increase" },
];

export const socialLinks = [
  { name: "Instagram", url: "https://instagram.com", icon: "instagram" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { name: "Behance", url: "https://behance.net", icon: "behance" },
  { name: "TikTok", url: "https://tiktok.com", icon: "tiktok" },
];

export const contactInfo = {
  email: "hello@nexorastudio.com",
  phone: "+6281234567890",
  address: "Jakarta, Indonesia",
  whatsapp: "6281234567890",
};