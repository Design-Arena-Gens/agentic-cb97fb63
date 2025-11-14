'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const researchAreas = [
  {
    title: 'Neural Dynamics',
    description: 'Investigating temporal patterns in large-scale neural populations and their role in cognitive computation.',
    fields: ['Dynamical Systems', 'Time Series Analysis', 'Attractor Networks'],
  },
  {
    title: 'Predictive Coding',
    description: 'Exploring hierarchical prediction models and their implementation in biological neural circuits.',
    fields: ['Bayesian Inference', 'Free Energy', 'Hierarchical Models'],
  },
  {
    title: 'Cognitive Architecture',
    description: 'Modeling the computational principles underlying memory, attention, and decision-making processes.',
    fields: ['Working Memory', 'Attention Mechanisms', 'Executive Function'],
  },
  {
    title: 'Neural Representations',
    description: 'Understanding how information is encoded, transformed, and decoded across neural populations.',
    fields: ['Population Coding', 'Manifold Learning', 'Dimensionality Reduction'],
  },
];

export default function Research() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  return (
    <motion.section
      id="research"
      ref={containerRef}
      style={{ opacity }}
      className="relative py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div style={{ y }} className="mb-24">
          <div className="flex items-center gap-6 mb-8">
            <div className="h-px w-16 bg-white/20" />
            <span className="text-xs tracking-[0.3em] uppercase text-white/40">Research Focus</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-extralight tracking-tight text-white/90">
            Areas of Investigation
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {researchAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="group relative"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                initial={false}
              />

              <div className="relative p-8 md:p-10 border border-white/10 rounded-2xl backdrop-blur-sm transition-all duration-500 group-hover:border-white/20">
                <motion.div
                  className="absolute top-8 left-8 text-6xl font-light text-white/5"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.div>

                <div className="relative z-10 space-y-6">
                  <h3 className="text-2xl md:text-3xl font-light text-white/90 tracking-wide">
                    {area.title}
                  </h3>

                  <p className="text-base text-white/50 leading-relaxed">
                    {area.description}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-4">
                    {area.fields.map((field, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                        className="text-xs px-4 py-2 rounded-full border border-white/20 text-white/60 tracking-wide"
                      >
                        {field}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
