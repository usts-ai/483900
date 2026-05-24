import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Conception', desc: 'Maquettes et prototypes UI' },
  { num: '02', title: 'Developpement', desc: 'Fonctionnalites et tests utilisateurs' },
  { num: '03', title: 'Deploiement', desc: 'Lancement et iterations feedback' },
];

const RecruitmentSection: React.FC = () => (
  <section id="recrutement" className="relative py-20 md:py-32 overflow-hidden">
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-148529157115f-772bcfc10da5?w=1920&q=80"
        alt="Atelier automobile"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D47A1]/40 to-[#C62828]/30" />
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C62828]/20 border border-[#C62828]/40 text-[#C62828] text-sm font-semibold mb-6">
            Recrutement en cours
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            Rejoignez l equipe
            <br />
            <span className="text-[#C62828]">developpeur mobile</span>
          </h2>
          <p className="text-[#B0B0B0] text-base sm:text-lg leading-relaxed mb-8">
            La V1 est livree. Nous cherchons un expert React Native pour enrichir les
            fonctionnalites, optimiser les performances et propulser Meetracers vers de
            nouvelles versions.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            {['React Native', 'Node.js', 'MongoDB', 'Geolocalisation'].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <motion.button
            type="button"
            className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-[#C62828] to-[#b71c1c] text-white font-bold text-lg"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 50px rgba(198,40,40,0.5)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            Postuler maintenant
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ x: 8 }}
              className="flex gap-5 p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <span className="text-4xl font-black text-[#C62828]/60">{step.num}</span>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">{step.title}</h3>
                <p className="text-[#B0B0B0] text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 p-6 rounded-2xl border border-[#0D47A1]/50 bg-[#0D47A1]/10"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-white font-semibold">Activite plateforme</span>
              <span className="text-[#4CAF50] text-sm font-medium">+24% ce mois</span>
            </div>
            <div className="flex items-end gap-2 h-24">
              {[40, 65, 45, 80, 55, 90, 70].map((h, idx) => (
                <motion.div
                  key={idx}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#0D47A1] to-[#C62828]"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + idx * 0.08, duration: 0.6 }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default RecruitmentSection;
