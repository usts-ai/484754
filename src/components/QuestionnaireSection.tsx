import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { questions } from '../data/mockData';

interface QuestionnaireSectionProps {
  onAnswer: (effect: Record<string, number>) => void;
}

const QuestionnaireSection = ({ onAnswer }: QuestionnaireSectionProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);

  const question = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleSelect = (index: number) => {
    setSelectedOption(index);
    onAnswer(question.options[index].effect);

    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setDirection(1);
        setCurrentStep((s) => s + 1);
        setSelectedOption(null);
      }
    }, 600);
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((s) => s - 1);
      setSelectedOption(null);
    }
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section id="questionnaire" className="relative py-20 sm:py-32 bg-[#1C1C1C] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#FFD1DC]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#667eea]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#FFD1DC] text-sm tracking-widest uppercase mb-4 block">
            Etape {currentStep + 1} sur {questions.length}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-4">
            Questionnaire <span className="text-[#AEC6CF]">olfactif</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Chaque reponse affine votre formule en temps reel
          </p>
        </motion.div>

        <div className="mb-8">
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FFD1DC] to-[#667eea] rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i <= currentStep ? 'bg-[#FFD1DC]' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl text-white font-light text-center mb-2">
                {question.title}
              </h3>
              <p className="text-white/40 text-center mb-8 sm:mb-12 text-sm sm:text-base">
                {question.subtitle}
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {question.options.map((option, i) => (
                  <motion.button
                    key={option.label}
                    onClick={() => handleSelect(i)}
                    whileHover={{ scale: 1.03, borderColor: 'rgba(255,209,220,0.5)' }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative p-4 sm:p-6 rounded-2xl border transition-all duration-300 text-left group ${
                      selectedOption === i
                        ? 'border-[#FFD1DC] bg-[#FFD1DC]/10 shadow-lg shadow-[#FFD1DC]/10'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <span className="text-2xl sm:text-3xl mb-2 sm:mb-3 block">{option.icon}</span>
                    <span className="text-white text-sm sm:text-base font-medium block">
                      {option.label}
                    </span>
                    {selectedOption === i && (
                      <motion.div
                        layoutId="selected-ring"
                        className="absolute inset-0 rounded-2xl border-2 border-[#FFD1DC]"
                        initial={false}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {currentStep > 0 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={handlePrev}
            className="mt-8 text-white/40 hover:text-white/70 text-sm transition-colors"
          >
            Retour a la question precedente
          </motion.button>
        )}

        {currentStep === questions.length - 1 && selectedOption !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <p className="text-[#BFD8B8] text-sm mb-4">Votre profil olfactif est pret !</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#formulation')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-full text-sm"
            >
              Voir ma formulation
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default QuestionnaireSection;
