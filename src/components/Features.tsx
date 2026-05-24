import React from 'react';
import { motion } from 'framer-motion';
import { features } from '../data/mockData';

const Features: React.FC = () => (
  <section id="fonctionnalites" className="relative py-20 md:py-32 bg-black overflow-hidden">
    <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#0D47A1]/10 rounded-full blur-3xl -translate-y-1/2" />
    <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#C62828]/10 rounded-full blur-3xl" />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 md:mb-20"
      >
        <span className="text-[#C62828] text-sm font-semibold uppercase tracking-widest">
          Fonctionnalites
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-4 mb-6">
          Tout pour vivre votre passion
        </h2>
        <p className="text-[#B0B0B0] max-w-2xl mx-auto text-base sm:text-lg">
          Trois piliers au coeur de Meetracers V1, prets pour les prochaines evolutions.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {features.map((feature, i) => (
          <motion.article
            key={feature.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
            whileHover={{ y: -8 }}
            className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <motion.img
                src={feature.image}
                alt={feature.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6 }}
              />
              <div
                className="absolute inset-0 opacity-60 pointer-events-none"
                style={{
                  background: `linear-gradient(to top, ${feature.accent}, transparent)`,
                }}
              />
            </div>
            <div className="p-6 md:p-8">
              <div
                className="w-10 h-1 rounded-full mb-4"
                style={{ backgroundColor: feature.accent }}
              />
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-[#B0B0B0] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
