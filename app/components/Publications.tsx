'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const publications = [
  {
    year: '2024',
    title: 'Temporal Dynamics of Predictive Neural Coding in Visual Cortex',
    journal: 'Nature Neuroscience',
    authors: 'Researcher et al.',
    link: '#',
  },
  {
    year: '2024',
    title: 'Hierarchical Inference Mechanisms in Prefrontal-Hippocampal Networks',
    journal: 'Neuron',
    authors: 'Researcher et al.',
    link: '#',
  },
  {
    year: '2023',
    title: 'Computational Principles of Working Memory Maintenance',
    journal: 'PLOS Computational Biology',
    authors: 'Researcher et al.',
    link: '#',
  },
  {
    year: '2023',
    title: 'Attractor Dynamics and Neural Population Geometry',
    journal: 'Journal of Neuroscience',
    authors: 'Researcher et al.',
    link: '#',
  },
  {
    year: '2022',
    title: 'Manifold Structure of Neural Representations in Decision-Making',
    journal: 'Current Biology',
    authors: 'Researcher et al.',
    link: '#',
  },
];

export default function Publications() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  return (
    <motion.section
      id="publications"
      ref={containerRef}
      style={{ opacity }}
      className="relative py-32 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div style={{ y }} className="mb-24">
          <div className="flex items-center gap-6 mb-8">
            <div className="h-px w-16 bg-white/20" />
            <span className="text-xs tracking-[0.3em] uppercase text-white/40">Selected Work</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-extralight tracking-tight text-white/90">
            Publications
          </h2>
        </motion.div>

        <div className="space-y-1">
          {publications.map((pub, index) => (
            <motion.a
              key={index}
              href={pub.link}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.23, 1, 0.32, 1],
              }}
              whileHover={{ x: 10 }}
              className="group block border-b border-white/5 hover:border-white/20 transition-all duration-500"
            >
              <div className="py-8 md:py-10 flex flex-col md:flex-row gap-6 md:gap-12">
                <motion.div
                  className="text-sm text-white/30 font-light tracking-wider min-w-[60px]"
                  initial={{ opacity: 0.3 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {pub.year}
                </motion.div>

                <div className="flex-1 space-y-3">
                  <h3 className="text-xl md:text-2xl font-light text-white/90 group-hover:text-white transition-colors duration-300 leading-relaxed">
                    {pub.title}
                  </h3>

                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-sm text-white/40">
                    <span className="font-light tracking-wide">{pub.journal}</span>
                    <span className="hidden md:block text-white/20">·</span>
                    <span className="font-light">{pub.authors}</span>
                  </div>
                </div>

                <motion.div
                  className="flex items-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1, x: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg
                    className="w-5 h-5 text-white/30"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </motion.div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
