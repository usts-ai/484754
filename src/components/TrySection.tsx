import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const moods = [
  {
    id: 'matin',
    label: 'Matin frais',
    emoji: '🌅',
    gradient: 'from-[#AEC6CF] to-[#BFD8B8]',
    description: 'Bergamote et notes aquatiques pour un reveil en douceur',
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80',
  },
  {
    id: 'soir',
    label: 'Soiree elegante',
    emoji: '🌙',
    gradient: 'from-[#667eea] to-[#764ba2]',
    description: 'Oud et musc pour une presence captivante',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
  },
  {
    id: 'romantique',
    label: 'Romance',
    emoji: '💕',
    gradient: 'from-[#FFD1DC] to-[#E8A0BF]',
    description: 'Rose de Damas et vanille pour un sillage envoutant',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80',
  },
];

const TrySection = () => {
  const [activeMood, setActiveMood] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const mood = moods[activeMood];

  return (
    <section id="essayer" className="relative py-20 sm:py-32 bg-gradient-to-b from-[#1C1C1C] to-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#FFD1DC] text-sm tracking-widest uppercase mb-4 block">
            Simulation immersive
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-4">
            Essayez <span className="text-[#AEC6CF]">virtuellement</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Explorez differentes ambiances olfactives avant de finaliser votre creation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-3">
            {moods.map((m, i) => (
              <motion.button
                key={m.id}
                onClick={() => { setActiveMood(i); setIsPlaying(false); }}
                whileHover={{ x: 4 }}
                className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl border text-left transition-all duration-300 ${
                  activeMood === i
                    ? 'border-white/30 bg-white/10'
                    : 'border-white/5 bg-white/5 hover:bg-white/10'
                }`}
              >
                <span className="text-2xl sm:text-3xl">{m.emoji}</span>
                <div>
                  <span className="text-white font-medium text-sm sm:text-base block">{m.label}</span>
                  <span className="text-white/40 text-xs sm:text-sm">{m.description}</span>
                </div>
                {activeMood === i && (
                  <motion.div
                    layoutId="active-mood"
                    className="ml-auto w-2 h-2 rounded-full bg-[#FFD1DC]"
                  />
                )}
              </motion.button>
            ))}
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={mood.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[4/5] sm:aspect-[3/4] rounded-3xl overflow-hidden"
              >
                <img
                  src={mood.image}
                  alt={mood.label}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${mood.gradient} opacity-40`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <motion.h3
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-2xl sm:text-3xl text-white font-light mb-2"
                  >
                    {mood.label}
                  </motion.h3>
                  <p className="text-white/60 text-sm mb-6">{mood.description}</p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                      isPlaying
                        ? 'bg-white text-[#1C1C1C]'
                        : 'bg-white/20 backdrop-blur-md text-white border border-white/30'
                    }`}
                  >
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isPlaying ? 'bg-[#1C1C1C]/10' : 'bg-white/20'
                    }`}>
                      {isPlaying ? '⏸' : '▶'}
                    </span>
                    {isPlaying ? 'Pause olfactive' : 'Lancer l experience'}
                  </motion.button>
                </div>

                {isPlaying && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-white/40"
                        style={{ left: `${20 + i * 12}%`, bottom: '30%' }}
                        animate={{
                          y: [-20, -120],
                          opacity: [0, 0.8, 0],
                          scale: [0.5, 1.5, 0.5],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.5,
                          ease: 'easeOut',
                        }}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrySection;
