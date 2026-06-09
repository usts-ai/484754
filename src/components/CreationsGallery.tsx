import { motion } from 'framer-motion';
import { creations } from '../data/mockData';

const CreationsGallery = () => {
  return (
    <section id="creations" className="relative py-20 sm:py-32 bg-[#1C1C1C] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#BFD8B8] text-sm tracking-widest uppercase mb-4 block">
            Inspirations
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-4">
            Creations <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">populaires</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Decouvrez les signatures les plus appreciees par notre communaute
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {creations.map((creation, i) => (
            <motion.div
              key={creation.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <motion.img
                  src={creation.image}
                  alt={creation.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-white text-lg sm:text-xl font-light mb-1">
                      {creation.name}
                    </h3>
                    <p className="text-white/50 text-xs sm:text-sm">{creation.notes}</p>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex flex-col items-center"
                  >
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14">
                      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                        <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                        <circle
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="#FFD1DC"
                          strokeWidth="2"
                          strokeDasharray={`${creation.match} 100`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-medium">
                        {creation.match}%
                      </span>
                    </div>
                    <span className="text-white/30 text-[10px] mt-1">Match</span>
                  </motion.div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 py-2.5 rounded-full border border-white/20 text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/10"
                >
                  Personnaliser cette base
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-20 text-center"
        >
          <div className="inline-block p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#667eea]/20 to-[#764ba2]/20 border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl sm:text-3xl text-white font-light mb-3">
              Pret a reveler votre essence ?
            </h3>
            <p className="text-white/50 text-sm sm:text-base mb-6 max-w-md mx-auto">
              Rejoignez plus de 12 000 createurs qui ont deja trouve leur signature olfactive
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(102,126,234,0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#questionnaire')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-full font-medium text-sm sm:text-base"
            >
              Creer mon parfum maintenant
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CreationsGallery;
