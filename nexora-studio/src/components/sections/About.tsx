"use client";

import { motion } from "framer-motion";

const aboutStats = [
  { value: "2024", label: "Tahun Berdiri" },
  { value: "50+", label: "Klien Dilayani" },
  { value: "120+", label: "Project Selesai" },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm text-primary font-semibold tracking-wider uppercase">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
            Mengenal Nexora Studio
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Kami adalah digital agency yang fokus membantu bisnis membangun identitas online profesional
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
              
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80"
                alt="Team working"
                className="rounded-xl w-full h-auto relative z-10"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 glass rounded-xl p-4 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">120+</div>
                  <div className="text-xs text-gray-400">Projects</div>
                </div>
                <div className="w-px h-10 bg-gray-700" />
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">50+</div>
                  <div className="text-xs text-gray-400">Clients</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold">
              Membangun Identitas Digital Profesional
            </h3>
            
            <p className="text-gray-400 leading-relaxed">
              Nexora Studio adalah digital agency yang fokus membantu bisnis membangun identitas online 
              profesional melalui website modern, branding visual, dan strategi digital. Kami percaya 
              setiap bisnis berhak tampil profesional di dunia digital.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Dengan pengalaman bertahun-tahun, kami telah membantu puluhan bisnis dari berbagai sektor 
              untuk meningkatkan kehadiran digital mereka dan menghasilkan lebih banyak leads.
            </p>

            <div className="flex flex-wrap gap-8 pt-4">
              {aboutStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <div className="glass rounded-xl p-8">
            <h4 className="text-xl font-bold mb-4">Visi Kami</h4>
            <p className="text-gray-400">
              Menjadi mitra terpercaya bagi bisnis Indonesia dalam membangun kehadiran digital yang 
              profesional dan efektif untuk menghasilkan conversions yang terukur.
            </p>
          </div>
          <div className="glass rounded-xl p-8">
            <h4 className="text-xl font-bold mb-4">Misi Kami</h4>
            <p className="text-gray-400">
              Memberikan layanan digital berkualitas tinggi dengan harga terjangkau, memastikan 
              setiap klien mendapatkan website yang tidak hanya indah tetapi juga menghasilkan 
              hasil bisnis yang nyata.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}