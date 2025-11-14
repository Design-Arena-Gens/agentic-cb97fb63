'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  return (
    <motion.section
      id="contact"
      ref={containerRef}
      style={{ opacity }}
      className="relative py-32 px-6 min-h-screen flex items-center"
    >
      <div className="max-w-5xl mx-auto w-full">
        <motion.div style={{ y }} className="space-y-16">
          <div>
            <div className="flex items-center gap-6 mb-8">
              <div className="h-px w-16 bg-white/20" />
              <span className="text-xs tracking-[0.3em] uppercase text-white/40">Get in Touch</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-extralight tracking-tight text-white/90 mb-8">
              Collaboration
            </h2>
            <p className="text-xl md:text-2xl font-light text-white/50 max-w-2xl leading-relaxed">
              Interested in research collaboration, academic discussion, or consulting opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 pt-8">
            <motion.a
              href="mailto:research@example.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ x: 10 }}
              className="group block border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-500 backdrop-blur-sm"
            >
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase text-white/40">Email</div>
                <div className="text-xl text-white/80 group-hover:text-white transition-colors font-light">
                  research@example.com
                </div>
              </div>
            </motion.a>

            <motion.a
              href="https://scholar.google.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ x: 10 }}
              className="group block border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-500 backdrop-blur-sm"
            >
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase text-white/40">Scholar</div>
                <div className="text-xl text-white/80 group-hover:text-white transition-colors font-light">
                  Google Scholar Profile
                </div>
              </div>
            </motion.a>

            <motion.a
              href="https://orcid.org"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ x: 10 }}
              className="group block border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-500 backdrop-blur-sm"
            >
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase text-white/40">ORCID</div>
                <div className="text-xl text-white/80 group-hover:text-white transition-colors font-light">
                  0000-0000-0000-0000
                </div>
              </div>
            </motion.a>

            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ x: 10 }}
              className="group block border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-500 backdrop-blur-sm"
            >
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase text-white/40">Code</div>
                <div className="text-xl text-white/80 group-hover:text-white transition-colors font-light">
                  GitHub Repository
                </div>
              </div>
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-16 border-t border-white/5"
          >
            <p className="text-sm text-white/30 font-light tracking-wider">
              Laboratory for Computational Neuroscience
              <br />
              Department of Neuroscience · University
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
