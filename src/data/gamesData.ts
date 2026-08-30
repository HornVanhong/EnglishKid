export interface MemoryCard {
  id: string;
  pairId: string;
  type: 'english' | 'khmer';
  text: string;
  emoji?: string;
  soundText?: string;
}

export interface WordMatchPair {
  id: string;
  english: string;
  khmer: string;
  emoji: string;
}

export interface WordPuzzleItem {
  id: string;
  word: string;
  khmer: string;
  emoji: string;
  scrambled: string[];
  hint: string;
  hintKhmer: string;
}

export interface BalloonItem {
  id: string;
  textEn: string;
  textKhmer: string;
  color: string;
}

export const memoryGamePacks = [
  {
    category: 'animals',
    nameEn: 'Animals Memory',
    nameKhmer: 'សត្វឆ្លាតវៃ',
    pairs: [
      { id: '1', en: 'Dog', km: 'ឆ្កែ', emoji: '🐶' },
      { id: '2', en: 'Cat', km: 'ឆ្មា', emoji: '🐱' },
      { id: '3', en: 'Elephant', km: 'ដំរី', emoji: '🐘' },
      { id: '4', en: 'Lion', km: 'តោ', emoji: '🦁' },
      { id: '5', en: 'Rabbit', km: 'ទន្សាយ', emoji: '🐰' },
      { id: '6', en: 'Fish', km: 'ត្រី', emoji: '🐟' },
    ],
  },
  {
    category: 'food',
    nameEn: 'Food Memory',
    nameKhmer: 'អាហារឆ្ងាញ់ៗ',
    pairs: [
      { id: '1', en: 'Apple', km: 'ផ្លែប៉ោម', emoji: '🍎' },
      { id: '2', en: 'Banana', km: 'ផ្លែចេក', emoji: '🍌' },
      { id: '3', en: 'Orange', km: 'ផ្លែក្រូច', emoji: '🍊' },
      { id: '4', en: 'Milk', km: 'ទឹកដោះគោ', emoji: '🥛' },
      { id: '5', en: 'Bread', km: 'នំប៉័ង', emoji: '🍞' },
      { id: '6', en: 'Egg', km: 'ពងមាន់', emoji: '🍳' },
    ],
  },
];

export const wordMatchPacks: WordMatchPair[] = [
  { id: 'wm1', english: 'Dog', khmer: 'ឆ្កែ', emoji: '🐶' },
  { id: 'wm2', english: 'Cat', khmer: 'ឆ្មា', emoji: '🐱' },
  { id: 'wm3', english: 'Bird', khmer: 'បក្សី', emoji: '🐦' },
  { id: 'wm4', english: 'Fish', khmer: 'ត្រី', emoji: '🐟' },
  { id: 'wm5', english: 'Apple', khmer: 'ផ្លែប៉ោម', emoji: '🍎' },
  { id: 'wm6', english: 'Water', khmer: 'ទឹក', emoji: '💧' },
];

export const wordPuzzlePacks: WordPuzzleItem[] = [
  {
    id: 'wp1',
    word: 'DOG',
    khmer: 'ឆ្កែ',
    emoji: '🐶',
    scrambled: ['O', 'D', 'G'],
    hint: 'A friendly pet that barks.',
    hintKhmer: 'សត្វចិញ្ចឹមដែលចូលចិត្តព្រុស និងស្មោះត្រង់។',
  },
  {
    id: 'wp2',
    word: 'CAT',
    khmer: 'ឆ្មា',
    emoji: '🐱',
    scrambled: ['T', 'C', 'A'],
    hint: 'A cute pet that says meow.',
    hintKhmer: 'សត្វចិញ្ចឹមគួរឱ្យស្រឡាញ់ដែលស្រែក ម៉េវៗ។',
  },
  {
    id: 'wp3',
    word: 'SUN',
    khmer: 'ព្រះអាទិត្យ',
    emoji: '☀️',
    scrambled: ['N', 'S', 'U'],
    hint: 'Shines bright and warm in the day.',
    hintKhmer: 'ចាំងពន្លឺក្តៅនិងភ្លឺចិញ្ចាចនៅពេលថ្ងៃ។',
  },
  {
    id: 'wp4',
    word: 'BALL',
    khmer: 'បាល់',
    emoji: '⚽',
    scrambled: ['L', 'B', 'A', 'L'],
    hint: 'Round toy you can kick and bounce.',
    hintKhmer: 'ប្រដាប់លេងរាងមូលដែលអ្នកអាចទាត់និងបោះ។',
  },
  {
    id: 'wp5',
    word: 'APPLE',
    khmer: 'ផ្លែប៉ោម',
    emoji: '🍎',
    scrambled: ['P', 'A', 'L', 'E', 'P'],
    hint: 'Sweet red fruit.',
    hintKhmer: 'ផ្លែឈើពណ៌ក្រហមផ្អែមឆ្ងាញ់។',
  },
];

export const balloonPacks = [
  {
    targetEn: 'Apple',
    targetKhmer: 'ផ្លែប៉ោម',
    targetEmoji: '🍎',
    balloons: [
      { id: 'b1', textEn: 'Apple', textKhmer: 'ផ្លែប៉ោម', isTarget: true, color: 'bg-red-400' },
      { id: 'b2', textEn: 'Banana', textKhmer: 'ផ្លែចេក', isTarget: false, color: 'bg-yellow-400' },
      { id: 'b3', textEn: 'Dog', textKhmer: 'ឆ្កែ', isTarget: false, color: 'bg-blue-400' },
      { id: 'b4', textEn: 'Milk', textKhmer: 'ទឹកដោះគោ', isTarget: false, color: 'bg-green-400' },
    ],
  },
  {
    targetEn: 'Cat',
    targetKhmer: 'ឆ្មា',
    targetEmoji: '🐱',
    balloons: [
      { id: 'b5', textEn: 'Lion', textKhmer: 'តោ', isTarget: false, color: 'bg-amber-400' },
      { id: 'b6', textEn: 'Cat', textKhmer: 'ឆ្មា', isTarget: true, color: 'bg-purple-400' },
      { id: 'b7', textEn: 'Fish', textKhmer: 'ត្រី', isTarget: false, color: 'bg-cyan-400' },
      { id: 'b8', textEn: 'Bread', textKhmer: 'នំប៉័ង', isTarget: false, color: 'bg-pink-400' },
    ],
  },
  {
    targetEn: 'Water',
    targetKhmer: 'ទឹក',
    targetEmoji: '💧',
    balloons: [
      { id: 'b9', textEn: 'Sun', textKhmer: 'ព្រះអាទិត្យ', isTarget: false, color: 'bg-orange-400' },
      { id: 'b10', textEn: 'Water', textKhmer: 'ទឹក', isTarget: true, color: 'bg-blue-400' },
      { id: 'b11', textEn: 'Tree', textKhmer: 'ដើមឈើ', isTarget: false, color: 'bg-emerald-400' },
      { id: 'b12', textEn: 'Ball', textKhmer: 'បាល់', isTarget: false, color: 'bg-rose-400' },
    ],
  },
];
