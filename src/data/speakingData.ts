export interface SpeakingPractice {
  id: string;
  phraseEn: string;
  phraseKhmer: string;
  phoneticKhmer: string;
  level: string;
  emoji: string;
  tipKhmer: string;
  tipEn: string;
  xpReward: number;
}

export const speakingData: SpeakingPractice[] = [
  {
    id: 'sp_1',
    phraseEn: 'I like apples.',
    phraseKhmer: 'ខ្ញុំចូលចិត្តផ្លែប៉ោម។',
    phoneticKhmer: 'អាយ ឡាយខ៍ អាប់ផលស៍',
    level: 'A1',
    emoji: '🍎',
    tipKhmer: 'បញ្ចេញខ្យល់ "ខ៍" (k) ស្រាលៗនៅចុងពាក្យ Like និងសំឡេង "ស៍" (s) នៅចុង Apples។',
    tipEn: 'Pronounce the soft "k" sound at the end of "like".',
    xpReward: 30,
  },
  {
    id: 'sp_2',
    phraseEn: 'Good morning!',
    phraseKhmer: 'អរុណសួស្តី!',
    phoneticKhmer: 'ហ្គូដ ម៉នីង',
    level: 'A1',
    emoji: '🌅',
    tipKhmer: 'និយាយដោយស្នាមញញឹម និងបញ្ចេញសំឡេង "Good" ឱ្យច្បាស់។',
    tipEn: 'Say it cheerfully with a smile!',
    xpReward: 30,
  },
  {
    id: 'sp_3',
    phraseEn: 'This is my dog.',
    phraseKhmer: 'នេះគឺជាឆ្កែរបស់ខ្ញុំ។',
    phoneticKhmer: 'ឌីស អ៊ីស ម៉ាយ ដក',
    level: 'A1',
    emoji: '🐶',
    tipKhmer: 'ដាក់អណ្តាតនៅចន្លោះធ្មេញបន្តិចពេលនិយាយពាក្យ "This" (th sound)។',
    tipEn: 'Place your tongue slightly between your teeth for the "Th" in "This".',
    xpReward: 30,
  },
  {
    id: 'sp_4',
    phraseEn: 'Thank you very much!',
    phraseKhmer: 'អរគុណច្រើនណាស់!',
    phoneticKhmer: 'ថេងខ៍ យូ វេរី ម៉ាត់ឆ៍',
    level: 'A1',
    emoji: '🙏',
    tipKhmer: 'ពាក្យ Thank បញ្ចេញសំឡេង "Th" និង "k" ចុងក្រោយ។',
    tipEn: 'Clear "Th" sound and polite tone.',
    xpReward: 30,
  },
  {
    id: 'sp_5',
    phraseEn: 'I love reading books.',
    phraseKhmer: 'ខ្ញុំស្រឡាញ់ការអានសៀវភៅ។',
    phoneticKhmer: 'អាយ ឡាវ រីដឌីង ប៊ុកស៍',
    level: 'A2',
    emoji: '📚',
    tipKhmer: 'ពាក្យ Books មានសំឡេង "s" ពីក្រោយព្រោះជាពហុវចនៈ។',
    tipEn: 'Add the soft "s" sound at the end of "books".',
    xpReward: 35,
  },
];
