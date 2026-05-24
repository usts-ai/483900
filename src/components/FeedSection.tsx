import React from 'react';
import { motion } from 'framer-motion';
import { feedPosts } from '../data/mockData';

const FeedSection: React.FC = () => (
  <section id="communaute" className="relative py-20 md:py-32 bg-gradient-to-b from-black to-[#0a0a12] overflow-hidden">
    <div className="absolute inset-0 opacity-30">
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#C62828]/50 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#0D47A1]/50 to-transparent" />
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12 md:mb-16"
      >
        <span className="text-[#B0B0B0] text-sm font-semibold uppercase tracking-widest">
          Fil d actualites
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-4 mb-4">
          La communaute en action
        </h2>
        <p className="text-[#B0B0B0] max-w-xl mx-auto">
          Partagez vos plus belles machines et vos experiences. Commentaires et likes en temps reel.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {feedPosts.map((post, i) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <div className="aspect-square overflow-hidden relative">
              <img
                src={post.image}
                alt={post.car}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-bold">{post.user}</p>
                <p className="text-[#C62828] text-sm">{post.car}</p>
              </div>
            </div>
            <div className="p-5">
              <p className="text-[#B0B0B0] text-sm mb-4 line-clamp-2">{post.text}</p>
              <div className="flex items-center justify-between text-sm">
                <div className="flex gap-4">
                  <motion.span
                    className="text-[#C62828] flex items-center gap-1"
                    whileHover={{ scale: 1.1 }}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    {post.likes}
                  </motion.span>
                  <span className="text-[#B0B0B0] flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    {post.comments}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default FeedSection;
