'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="space-y-2"
          >
            <h1 className="text-7xl md:text-9xl font-extralight tracking-tight text-white/90 leading-[0.9]">
              Neural
            </h1>
            <h1 className="text-7xl md:text-9xl font-extralight tracking-tight text-white/90 leading-[0.9]">
              Architecture
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="space-y-6 max-w-2xl"
          >
            <div className="h-px w-24 bg-gradient-to-r from-white/40 to-transparent" />

            <p className="text-xl md:text-2xl font-light text-white/60 leading-relaxed tracking-wide">
              Computational neuroscience research exploring the fundamental principles of neural computation,
              cognitive architecture, and emergent intelligence.
            </p>

            <div className="flex gap-8 pt-6">
              <motion.div
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <a
                  href="#research"
                  className="text-sm tracking-widest uppercase text-white/80 hover:text-white transition-colors border-b border-white/20 hover:border-white/80 pb-1"
                >
                  Research
                </a>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <a
                  href="#publications"
                  className="text-sm tracking-widest uppercase text-white/80 hover:text-white transition-colors border-b border-white/20 hover:border-white/80 pb-1"
                >
                  Publications
                </a>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <a
                  href="#contact"
                  className="text-sm tracking-widest uppercase text-white/80 hover:text-white transition-colors border-b border-white/20 hover:border-white/80 pb-1"
                >
                  Contact
                </a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-16 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
