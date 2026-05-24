import React from 'react';
import { motion } from 'framer-motion';
import { socialLinks } from '../data/mockData';

const Footer: React.FC = () => {
  const columns = [
    {
      title: 'Application',
      links: ['Fonctionnalites', 'Evenements', 'Communaute', 'Telecharger'],
    },
    {
      title: 'Projet',
      links: ['A propos', 'Stack technique', 'Roadmap', 'Recrutement'],
    },
    {
      title: 'Legal',
      links: ['Mentions legales', 'Confidentialite', 'CGU', 'Cookies'],
    },
  ];

  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D47A1]/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#C62828]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C62828] to-[#0D47A1] flex items-center justify-center text-white font-bold">
                MR
              </span>
              <span className="text-white font-bold text-xl">
                Meet<span className="text-[#C62828]">racers</span>
              </span>
            </motion.div>
            <p className="text-[#B0B0B0] text-sm leading-relaxed max-w-xs">
              Le reseau social automobile qui connecte les passionnes. V1 livree, evolution continue.
            </p>
          </div>

          {columns.map((col, colIndex) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: colIndex * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-[#B0B0B0] text-sm hover:text-[#C62828] transition-colors inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10">
          <p className="text-[#B0B0B0] text-sm text-center md:text-left">
            2026 Meetracers. Tous droits reserves. Demo visuelle.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#B0B0B0] hover:text-white hover:border-[#C62828] hover:bg-[#C62828]/10 transition-all"
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.name}
              >
                <span className="text-xs font-bold">{social.name.charAt(0)}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
