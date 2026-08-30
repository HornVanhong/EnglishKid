export interface ListeningExercise {
  id: string;
  audioText: string;
  questionEn: string;
  questionKhmer: string;
  level: string;
  options: {
    id: string;
    textEn: string;
    textKhmer: string;
    isCorrect: boolean;
  }[];
  explanationEn: string;
  explanationKhmer: string;
  xpReward: number;
}

export const listeningData: ListeningExercise[] = [
  {
    id: 'list_1',
    audioText: 'I like apples.',
    questionEn: 'What did you hear?',
    questionKhmer: 'តើអ្នកបានឮអ្វី?',
    level: 'A1',
    options: [
      { id: '1', textEn: 'I like bananas.', textKhmer: 'ខ្ញុំចូលចិត្តចេក។', isCorrect: false },
      { id: '2', textEn: 'I like apples.', textKhmer: 'ខ្ញុំចូលចិត្តផ្លែប៉ោម។', isCorrect: true },
      { id: '3', textEn: 'I like oranges.', textKhmer: 'ខ្ញុំចូលចិត្តក្រូច។', isCorrect: false },
    ],
    explanationEn: 'The speaker said "I like apples."',
    explanationKhmer: 'I like apples. = ខ្ញុំចូលចិត្តផ្លែប៉ោម។',
    xpReward: 20,
  },
  {
    id: 'list_2',
    audioText: 'The dog is sleeping under the tree.',
    questionEn: 'What did you hear?',
    questionKhmer: 'តើអ្នកបានឮអ្វី?',
    level: 'A1',
    options: [
      { id: '1', textEn: 'The cat is running fast.', textKhmer: 'ឆ្មាកំពុងរត់យ៉ាងលឿន។', isCorrect: false },
      { id: '2', textEn: 'The dog is sleeping under the tree.', textKhmer: 'ឆ្កែកំពុងដេកនៅក្រោមដើមឈើ។', isCorrect: true },
      { id: '3', textEn: 'The duck is swimming.', textKhmer: 'ទាកំពុងហែលទឹក។', isCorrect: false },
    ],
    explanationEn: 'The audio said: "The dog is sleeping under the tree."',
    explanationKhmer: 'The dog is sleeping under the tree. = ឆ្កែកំពុងដេកនៅក្រោមដើមឈើ។',
    xpReward: 25,
  },
  {
    id: 'list_3',
    audioText: 'She has two blue balloons.',
    questionEn: 'What did you hear?',
    questionKhmer: 'តើអ្នកបានឮអ្វី?',
    level: 'A1',
    options: [
      { id: '1', textEn: 'She has two blue balloons.', textKhmer: 'នាងមានប៉េងប៉ោងពណ៌ខៀវចំនួនពីរ។', isCorrect: true },
      { id: '2', textEn: 'She has three red balls.', textKhmer: 'នាងមានបាល់ក្រហមចំនួនបី។', isCorrect: false },
      { id: '3', textEn: 'He has one blue kite.', textKhmer: 'គាត់មានខ្លែងខៀវមួយ។', isCorrect: false },
    ],
    explanationEn: 'She has two blue balloons.',
    explanationKhmer: 'She has two blue balloons. = នាងមានប៉េងប៉ោងពណ៌ខៀវចំនួនពីរ។',
    xpReward: 25,
  },
  {
    id: 'list_4',
    audioText: 'Good morning, teacher!',
    questionEn: 'What did you hear?',
    questionKhmer: 'តើអ្នកបានឮអ្វី?',
    level: 'A1',
    options: [
      { id: '1', textEn: 'Good night, friends!', textKhmer: 'រាត្រីសួស្តី មិត្តភក្តិ!', isCorrect: false },
      { id: '2', textEn: 'Good morning, teacher!', textKhmer: 'អរុណសួស្តី លោកគ្រូ/អ្នកគ្រូ!', isCorrect: true },
      { id: '3', textEn: 'Good afternoon, mom!', textKhmer: 'ទិវាសួស្តី ម៉ាក់!', isCorrect: false },
    ],
    explanationEn: 'Good morning, teacher!',
    explanationKhmer: 'Good morning, teacher! = អរុណសួស្តី លោកគ្រូ/អ្នកគ្រូ!',
    xpReward: 20,
  },
];
