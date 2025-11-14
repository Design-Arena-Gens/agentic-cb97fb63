'use client';

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import NeuralField from './components/NeuralField';
import Hero from './components/Hero';
import Research from './components/Research';
import Publications from './components/Publications';
import Contact from './components/Contact';
import Cursor from './components/Cursor';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.98]);

  if (!mounted) return null;

  return (
    <>
      <Cursor />
      <NeuralField />

      <main className="relative z-10">
        <motion.div style={{ opacity, scale }}>
          <Hero />
        </motion.div>

        <Research />
        <Publications />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
            <p>© 2025 Computational Neuroscience Research</p>
            <p className="font-light tracking-wider">Neural Architecture · Cognitive Systems</p>
          </div>
        </div>
      </footer>
    </>
  );
}
