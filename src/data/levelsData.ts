import { LearningLevel } from '../types';

export interface LevelInfo {
  id: LearningLevel;
  badge: string;
  nameEn: string;
  nameKhmer: string;
  descEn: string;
  descKhmer: string;
  color: string;
  bgLight: string;
  borderColor: string;
  topics: {
    id: string;
    nameEn: string;
    nameKhmer: string;
    emoji: string;
    wordCount: number;
  }[];
}

export const levelsData: LevelInfo[] = [
  {
    id: 'A1',
    badge: '🟢 A1',
    nameEn: 'Beginner Level',
    nameKhmer: 'កម្រិតចាប់ផ្តើមដំបូង',
    descEn: 'Starter English: Alphabet, Numbers, Animals, Colors, Food, Family, Body Parts, Toys.',
    descKhmer: 'រៀនមូលដ្ឋានគ្រឹះ៖ អក្សរ A-Z, លេខ, សត្វ, ពណ៌, អាហារ, គ្រួសារ, រាងកាយ, ប្រដាប់លេង។',
    color: 'text-emerald-600',
    bgLight: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    topics: [
      { id: 'alphabet', nameEn: 'Alphabet A-Z', nameKhmer: 'អក្សរអង់គ្លេស', emoji: '🔤', wordCount: 26 },
      { id: 'animals', nameEn: 'Animals', nameKhmer: 'សត្វ', emoji: '🐶', wordCount: 10 },
      { id: 'food', nameEn: 'Food & Fruits', nameKhmer: 'អាហារ & ផ្លែឈើ', emoji: '🍎', wordCount: 8 },
      { id: 'colors', nameEn: 'Colors', nameKhmer: 'ពណ៌', emoji: '🎨', wordCount: 6 },
      { id: 'numbers', nameEn: 'Numbers', nameKhmer: 'លេខ & ការរាប់', emoji: '🔢', wordCount: 6 },
      { id: 'family', nameEn: 'Family', nameKhmer: 'គ្រួសារ', emoji: '👨‍👩‍👧', wordCount: 4 },
      { id: 'bodyParts', nameEn: 'Body Parts', nameKhmer: 'ផ្នែករាងកាយ', emoji: '👀', wordCount: 4 },
      { id: 'school', nameEn: 'School', nameKhmer: 'សាលារៀន', emoji: '🏫', wordCount: 2 },
      { id: 'toys', nameEn: 'Toys', nameKhmer: 'ប្រដាប់ក្មេងលេង', emoji: '🧸', wordCount: 2 },
    ],
  },
  {
    id: 'A2',
    badge: '🟢 A2',
    nameEn: 'Elementary Level',
    nameKhmer: 'កម្រិតបឋម',
    descEn: 'Daily activities, transport, weather, jobs, shopping, and short conversation phrases.',
    descKhmer: 'សកម្មភាពប្រចាំថ្ងៃ, ការធ្វើដំណើរ, អាកាសធាតុ, មុខរបរ, ការទិញទំនិញ, និងការសន្ទនាខ្លីៗ។',
    color: 'text-cyan-600',
    bgLight: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    topics: [
      { id: 'dailyActivities', nameEn: 'Daily Activities', nameKhmer: 'សកម្មភាពប្រចាំថ្ងៃ', emoji: '🏃', wordCount: 6 },
      { id: 'transportation', nameEn: 'Transportation', nameKhmer: 'ការធ្វើដំណើរ', emoji: '🚗', wordCount: 4 },
      { id: 'jobs', nameEn: 'Jobs & Professions', nameKhmer: 'មុខរបរ & អាជីព', emoji: '👨‍⚕️', wordCount: 4 },
      { id: 'weather', nameEn: 'Weather & Nature', nameKhmer: 'អាកាសធាតុ & ធម្មជាតិ', emoji: '☀️', wordCount: 4 },
    ],
  },
  {
    id: 'B1',
    badge: '🟡 B1',
    nameEn: 'Intermediate Level',
    nameKhmer: 'កម្រិតមធ្យម',
    descEn: 'Everyday conversations, describing people, past events, future plans, simple storytelling.',
    descKhmer: 'ការសន្ទនាប្រចាំថ្ងៃ, ការពិពណ៌នាមនុស្ស, រឿងរ៉ាវអតីតកាល, ផែនការអនាគត។',
    color: 'text-amber-600',
    bgLight: 'bg-amber-50',
    borderColor: 'border-amber-200',
    topics: [
      { id: 'conversations', nameEn: 'Conversations', nameKhmer: 'ការសន្ទនា', emoji: '💬', wordCount: 8 },
      { id: 'feelings', nameEn: 'Feelings & Emotions', nameKhmer: 'អារម្មណ៍ & ចិត្ត', emoji: '😊', wordCount: 6 },
    ],
  },
  {
    id: 'B2',
    badge: '🟡 B2',
    nameEn: 'Upper Intermediate',
    nameKhmer: 'មធ្យមកម្រិតខ្ពស់',
    descEn: 'Advanced conversation topics, reading longer stories, structured grammar.',
    descKhmer: 'ការសន្ទនាកម្រិតខ្ពស់, ការអានរឿងនិទានវែងៗ, វេយ្យាករណ៍ស៊ីជម្រៅ។',
    color: 'text-purple-600',
    bgLight: 'bg-purple-50',
    borderColor: 'border-purple-200',
    topics: [
      { id: 'storytelling', nameEn: 'Storytelling & Reading', nameKhmer: 'ការអានរឿងនិទាន', emoji: '📖', wordCount: 6 },
    ],
  },
  {
    id: 'C1_C2',
    badge: '🔴 C1 / C2',
    nameEn: 'Fluent & Mastery',
    nameKhmer: 'កម្រិតស្ទាត់ជំនាញ',
    descEn: 'Advanced vocabulary, fun English idioms, and natural speaking fluency.',
    descKhmer: 'វាក្យសព្ទកម្រិតខ្ពស់, សំនួនវោហារស័ព្ទ (Idioms), ការនិយាយយ៉ាងស្ទាត់ជំនាញ។',
    color: 'text-rose-600',
    bgLight: 'bg-rose-50',
    borderColor: 'border-rose-200',
    topics: [
      { id: 'idioms', nameEn: 'Fun Idioms', nameKhmer: 'សំនួនវោហារស័ព្ទកំប្លែង', emoji: '💡', wordCount: 5 },
    ],
  },
];
