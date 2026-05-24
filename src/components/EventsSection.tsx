import React from 'react';
import { motion } from 'framer-motion';
import { events } from '../data/mockData';

const EventsSection: React.FC = () => (
  <section id="evenements" className="relative py-20 md:py-32 bg-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16"
      >
        <div>
          <span className="text-[#C62828] text-sm font-semibold uppercase tracking-widest">
            Evenements
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-4">
            Rencontres a venir
          </h2>
        </div>
        <p className="text-[#B0B0B0] max-w-md text-sm sm:text-base">
          Organisez ou rejoignez des rassemblements locaux. Le match entre passionnes facilite chaque sortie.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((event, i) => (
          <motion.article
            key={event.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ scale: 1.02 }}
            className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5"
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#C62828] text-white text-xs font-bold">
                {event.attendees} inscrits
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[#0D47A1] text-xs font-semibold uppercase tracking-wider mb-2">
                {event.date}
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{event.title}</h3>
              <p className="text-[#B0B0B0] text-sm flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {event.location}
              </p>
              <motion.button
                type="button"
                className="mt-4 w-full py-2.5 rounded-lg border border-[#C62828]/50 text-[#C62828] text-sm font-semibold hover:bg-[#C62828] hover:text-white transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Voir les details
              </motion.button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default EventsSection;
