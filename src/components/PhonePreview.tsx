import React from 'react';
import { motion } from 'framer-motion';

const PhonePreview: React.FC = () => (
  <section className="relative py-20 md:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#0D47A1] text-sm font-semibold uppercase tracking-widest">
            Experience mobile
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-4 mb-6 leading-tight">
            Une interface intuitive pour les passionnes
          </h2>
          <p className="text-[#B0B0B0] text-base sm:text-lg leading-relaxed mb-8">
            Design adapte aux amateurs de voitures : navigation fluide, profils riches,
            chat et geolocalisation pour les evenements. React Native, Node.js, MongoDB.
          </p>

          <div className="space-y-4">
            {[
              { label: 'React Native', pct: 95 },
              { label: 'Node.js / Express', pct: 90 },
              { label: 'MongoDB', pct: 85 },
            ].map((tech, i) => (
              <motion.div
                key={tech.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white font-medium">{tech.label}</span>
                  <span className="text-[#B0B0B0]">{tech.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#C62828] to-[#0D47A1]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="relative w-[260px] sm:w-[300px] md:w-[320px]"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-[#C62828]/30 to-[#0D47A1]/30 rounded-[3rem] blur-2xl" />
              <div className="relative rounded-[2.5rem] border-4 border-[#333] bg-black overflow-hidden shadow-2xl">
                <div className="h-6 bg-black flex items-center justify-center">
                  <div className="w-20 h-4 bg-[#1a1a1a] rounded-full" />
                </div>
                <img
                  src="https://images.unsplash.com/photo-1617788138017-80ad40651399?w=640&q=80"
                  alt="Apercu application"
                  className="w-full aspect-[9/16] object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black to-transparent">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#C62828] flex items-center justify-center text-white text-xs font-bold">
                      AM
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">Alex M.</p>
                      <p className="text-[#B0B0B0] text-xs">Porsche 911 GT3</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default PhonePreview;
