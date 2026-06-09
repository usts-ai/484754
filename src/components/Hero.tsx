import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const titleWords = ['Votre', 'parfum,', 'votre', 'essence'];

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="accueil" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1920&q=80"
          alt="Atelier de parfumerie"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/70 via-[#1C1C1C]/50 to-[#1C1C1C]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10" />
      </motion.div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#FFD1DC] animate-pulse" />
              <span className="text-white/70 text-xs sm:text-sm tracking-wider">
                Intelligence olfactive par IA
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-6">
              {titleWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
                  className={`inline-block mr-3 sm:mr-4 ${
                    i === 1 || i === 3
                      ? 'bg-gradient-to-r from-[#FFD1DC] to-[#AEC6CF] bg-clip-text text-transparent font-medium'
                      : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-white/60 text-base sm:text-lg max-w-lg mb-8 leading-relaxed"
            >
              Repondez a quelques questions, notre IA ajuste en temps reel les dosages
              de rose, musc et essences rares pour reveler votre signature unique.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,209,220,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollTo('#questionnaire')}
                className="px-8 py-4 bg-gradient-to-r from-[#FFD1DC] to-[#AEC6CF] text-[#1C1C1C] font-medium rounded-full text-sm sm:text-base"
              >
                Commencer la creation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, borderColor: 'rgba(255,209,220,0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollTo('#essayer')}
                className="px-8 py-4 border border-white/30 text-white rounded-full text-sm sm:text-base hover:bg-white/5 transition-colors"
              >
                Essayer virtuellement
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="flex items-center gap-8 mt-12"
            >
              {[
                { value: '12K+', label: 'Creations' },
                { value: '98%', label: 'Satisfaction' },
                { value: '47', label: 'Essences' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + i * 0.1 }}
                >
                  <div className="text-2xl sm:text-3xl font-light text-white">{stat.value}</div>
                  <div className="text-white/40 text-xs sm:text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-white/10"
              />
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-8 rounded-3xl overflow-hidden shadow-2xl shadow-[#667eea]/20"
              >
                <img
                  src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80"
                  alt="Flacon de parfum"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {[
                { label: 'Rose 35%', top: '5%', left: '-10%', color: '#E8A0BF' },
                { label: 'Musc 25%', top: '20%', right: '-15%', color: '#D4C5B0' },
                { label: 'Oud 8%', bottom: '15%', left: '0%', color: '#5C4033' },
              ].map((tag, i) => (
                <motion.div
                  key={tag.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + i * 0.2 }}
                  style={{ top: tag.top, left: tag.left, right: tag.right, bottom: tag.bottom }}
                  className="absolute px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs"
                >
                  <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: tag.color }} />
                  {tag.label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5"
        >
          <motion.div className="w-1 h-2 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
