import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/mockData';

const StatsBar: React.FC = () => (
  <section className="relative py-12 md:py-16 bg-black border-y border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="text-center group"
          >
            <motion.p
              className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2"
              whileHover={{ scale: 1.05, color: '#C62828' }}
            >
              {stat.value}
            </motion.p>
            <p className="text-[#B0B0B0] text-xs sm:text-sm uppercase tracking-wider">
              {stat.label}
            </p>
            <div className="mt-3 mx-auto w-12 h-0.5 bg-gradient-to-r from-transparent via-[#C62828] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsBar;
