'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function NeuralField() {
  const [nodes, setNodes] = useState<Array<{ x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const generateNodes = () => {
      const newNodes = [];
      for (let i = 0; i < 30; i++) {
        newNodes.push({
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 5,
        });
      }
      setNodes(newNodes);
    };

    generateNodes();
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 neural-grid opacity-30" />

      <motion.div
        className="absolute inset-0 neural-gradient"
        animate={{
          background: [
            'radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.03) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {nodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
          }}
          animate={{
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + node.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: node.delay,
          }}
        />
      ))}

      <svg className="absolute inset-0 w-full h-full">
        {nodes.map((node, i) => {
          if (i < nodes.length - 1) {
            const nextNode = nodes[i + 1];
            return (
              <motion.line
                key={i}
                x1={`${node.x}%`}
                y1={`${node.y}%`}
                x2={`${nextNode.x}%`}
                y2={`${nextNode.y}%`}
                stroke="rgba(255, 255, 255, 0.05)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: [0, 1, 0],
                  opacity: [0, 0.3, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: node.delay,
                }}
              />
            );
          }
          return null;
        })}
      </svg>
    </div>
  );
}
