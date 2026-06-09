import { motion } from 'framer-motion';
import type { Ingredient } from '../data/mockData';

interface FormulationPanelProps {
  ingredients: Ingredient[];
}

const FormulationPanel = ({ ingredients }: FormulationPanelProps) => {
  const total = ingredients.reduce((sum, ing) => sum + ing.dosage, 0);

  return (
    <section id="formulation" className="relative py-20 sm:py-32 bg-[#0f0f0f] overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1920&q=80"
          alt="Fleurs de rose"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0f0f0f]/90" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#AEC6CF] text-sm tracking-widest uppercase mb-4 block">
            Formulation en temps reel
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-4">
            Votre <span className="bg-gradient-to-r from-[#FFD1DC] to-[#AEC6CF] bg-clip-text text-transparent">signature</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Dosages ajustes dynamiquement selon vos preferences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-4 sm:space-y-5">
            {ingredients.map((ing, i) => (
              <motion.div
                key={ing.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: ing.color }}
                      whileHover={{ scale: 1.5 }}
                    />
                    <span className="text-white text-sm sm:text-base">{ing.name}</span>
                  </div>
                  <motion.span
                    key={ing.dosage}
                    initial={{ scale: 1.3, color: '#FFD1DC' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    className="text-white font-medium text-sm sm:text-base"
                  >
                    {ing.dosage}%
                  </motion.span>
                </div>
                <div className="h-2 sm:h-3 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full relative"
                    style={{ backgroundColor: ing.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${ing.dosage}%` }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    />
                  </motion.div>
                </div>
                <p className="text-white/30 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {ing.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square max-w-sm mx-auto">
              <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                {(() => {
                  const circumference = 2 * Math.PI * 70;
                  let offset = 0;
                  return ingredients.map((ing, i) => {
                    const segment = (ing.dosage / total) * circumference;
                    const currentOffset = offset;
                    offset += segment;
                    return (
                      <motion.circle
                        key={ing.id}
                        cx="100"
                        cy="100"
                        r="70"
                        fill="none"
                        stroke={ing.color}
                        strokeWidth="20"
                        strokeDasharray={`${segment} ${circumference}`}
                        strokeDashoffset={-currentOffset}
                        initial={{ strokeDasharray: `0 ${circumference}` }}
                        whileInView={{ strokeDasharray: `${segment} ${circumference}` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.15 }}
                      />
                    );
                  });
                })()}
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&q=80"
                    alt="Votre creation"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <p className="text-white mt-4 text-sm sm:text-base font-light">Essence No. 47</p>
                <p className="text-white/40 text-xs">Formule personnalisee</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-full text-sm hover:bg-white/20 transition-colors"
              >
                Sauvegarder
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#FFD1DC] to-[#AEC6CF] text-[#1C1C1C] rounded-full text-sm font-medium"
              >
                Partager
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FormulationPanel;
