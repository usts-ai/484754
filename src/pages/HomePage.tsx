import { useState, useCallback } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import QuestionnaireSection from '../components/QuestionnaireSection';
import FormulationPanel from '../components/FormulationPanel';
import TrySection from '../components/TrySection';
import CreationsGallery from '../components/CreationsGallery';
import Footer from '../components/Footer';
import { ingredients as baseIngredients } from '../data/mockData';
import type { Ingredient } from '../data/mockData';

const HomePage = () => {
  const [ingredients, setIngredients] = useState<Ingredient[]>(baseIngredients);

  const handleAnswer = useCallback((effect: Record<string, number>) => {
    setIngredients((prev) => {
      const updated = prev.map((ing) => {
        const delta = effect[ing.id] || 0;
        const newDosage = Math.max(5, Math.min(50, ing.dosage + delta));
        return { ...ing, dosage: newDosage };
      });
      const total = updated.reduce((s, i) => s + i.dosage, 0);
      if (total === 0) return updated;
      return updated.map((ing) => ({
        ...ing,
        dosage: Math.round((ing.dosage / total) * 100),
      }));
    });
  }, []);

  return (
    <div className="bg-[#1C1C1C] min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <QuestionnaireSection onAnswer={handleAnswer} />
        <FormulationPanel ingredients={ingredients} />
        <TrySection />
        <CreationsGallery />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
