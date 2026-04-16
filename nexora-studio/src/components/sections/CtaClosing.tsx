"use client";

import { motion } from "framer-motion";
import { contactInfo } from "@/lib/data";

export default function CtaClosing() {
  const whatsappLink = `https://wa.me/${contactInfo.whatsapp}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/10 to-background" />
      
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Grow Your Business{" "}
            <span className="gradient-text">Digitally?</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Konsultasikan kebutuhan digital Anda sekarang. Gratis, tanpa komitmen.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-full gradient-bg text-white font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25"
            >
              Start Project
            </motion.a>
            
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-full glass text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-3"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.173-.148.298-.347.447-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.195.194 1.652.149.575-.063 1.029-.774 1.029-1.511 0-1.054-.901-2.006-1.845-2.165-.482-.082-.883-.139-1.253-.236l-.45.01c-.664 0-1.254-.022-1.791-.122-.535-.099-.809-.672-.809-1.121 0-.748.66-1.447 1.478-1.653l.45-.01c-.08.317-.13.663-.13 1.016 0 .447.12 1.03.76 1.973z"/>
              </svg>
              Chat WhatsApp
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}