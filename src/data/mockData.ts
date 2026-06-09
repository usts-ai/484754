export interface Ingredient {
  id: string;
  name: string;
  color: string;
  dosage: number;
  description: string;
}

export interface Question {
  id: number;
  title: string;
  subtitle: string;
  options: { label: string; icon: string; effect: Record<string, number> }[];
}

export const ingredients: Ingredient[] = [
  {
    id: 'rose',
    name: 'Rose de Damas',
    color: '#E8A0BF',
    dosage: 35,
    description: 'Fleur royale, elegante et romantique',
  },
  {
    id: 'musc',
    name: 'Musc Blanc',
    color: '#D4C5B0',
    dosage: 25,
    description: 'Chaleur sensuelle et enveloppante',
  },
  {
    id: 'bergamote',
    name: 'Bergamote',
    color: '#F4D35E',
    dosage: 20,
    description: 'Fraicheur citrique et lumineuse',
  },
  {
    id: 'vanille',
    name: 'Vanille Bourbon',
    color: '#C9A66B',
    dosage: 12,
    description: 'Douceur gourmande et addictive',
  },
  {
    id: 'oud',
    name: 'Oud Royal',
    color: '#5C4033',
    dosage: 8,
    description: 'Profondeur boisee et mystique',
  },
];

export const questions: Question[] = [
  {
    id: 1,
    title: 'Quelle ambiance recherchez-vous ?',
    subtitle: 'Definissez l atmosphère de votre signature olfactive',
    options: [
      { label: 'Romantique', icon: '🌹', effect: { rose: 15, musc: 10 } },
      { label: 'Energisante', icon: '✨', effect: { bergamote: 20, rose: -5 } },
      { label: 'Mysterieuse', icon: '🌙', effect: { oud: 12, musc: 8 } },
      { label: 'Gourmande', icon: '🍯', effect: { vanille: 15, musc: 5 } },
    ],
  },
  {
    id: 2,
    title: 'Quelle intensite preferez-vous ?',
    subtitle: 'Du sillage leger au parfum tenace',
    options: [
      { label: 'Legere', icon: '🍃', effect: { bergamote: 10, rose: 5 } },
      { label: 'Moderee', icon: '💫', effect: { rose: 8, musc: 8 } },
      { label: 'Intense', icon: '🔥', effect: { oud: 10, musc: 12 } },
      { label: 'Audacieuse', icon: '⚡', effect: { oud: 15, vanille: 10 } },
    ],
  },
  {
    id: 3,
    title: 'Pour quelle occasion ?',
    subtitle: 'Chaque moment merite sa propre essence',
    options: [
      { label: 'Quotidien', icon: '☀️', effect: { bergamote: 12, rose: 5 } },
      { label: 'Soiree', icon: '🥂', effect: { oud: 8, musc: 10 } },
      { label: 'Special', icon: '💎', effect: { rose: 12, vanille: 8 } },
      { label: 'Voyage', icon: '✈️', effect: { bergamote: 8, oud: 6 } },
    ],
  },
];

export const creations = [
  {
    id: 1,
    name: 'Aurore Rose',
    notes: 'Rose, Musc, Bergamote',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
    match: 94,
  },
  {
    id: 2,
    name: 'Nuit d Oud',
    notes: 'Oud, Vanille, Musc',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80',
    match: 88,
  },
  {
    id: 3,
    name: 'Matin d Or',
    notes: 'Bergamote, Vanille, Rose',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
    match: 91,
  },
];

export const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Questionnaire', href: '#questionnaire' },
  { label: 'Formulation', href: '#formulation' },
  { label: 'Essayer', href: '#essayer' },
  { label: 'Creations', href: '#creations' },
];
