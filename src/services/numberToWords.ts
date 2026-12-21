const ONES = [
  '',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];

const TENS = [
  '',
  '',
  'twenty',
  'thirty',
  'forty',
  'fifty',
  'sixty',
  'seventy',
  'eighty',
  'ninety',
];

/**
 * Converts an integer (0..1000, supports up to 9999) into accurate English spelling
 * using standard hyphenation for compound tens (e.g., 21 -> "twenty-one",
 * 105 -> "one hundred five", 242 -> "two hundred forty-two", 1000 -> "one thousand").
 */
export function numberToEnglishWords(n: number): string {
  const num = Math.floor(Math.max(0, Math.min(9999, n)));
  if (num === 0) return 'zero';

  const convertBelow100 = (x: number): string => {
    if (x < 20) return ONES[x];
    const t = Math.floor(x / 10);
    const o = x % 10;
    return o === 0 ? TENS[t] : `${TENS[t]}-${ONES[o]}`;
  };

  const parts: string[] = [];
  const thousands = Math.floor(num / 1000);
  const remAfterThousands = num % 1000;

  if (thousands > 0) {
    parts.push(`${ONES[thousands]} thousand`);
  }

  const hundreds = Math.floor(remAfterThousands / 100);
  const remAfterHundreds = remAfterThousands % 100;

  if (hundreds > 0) {
    parts.push(`${ONES[hundreds]} hundred`);
  }

  if (remAfterHundreds > 0) {
    parts.push(convertBelow100(remAfterHundreds));
  }

  return parts.join(' ');
}

export function getNumberWordTokens(n: number): string[] {
  return numberToEnglishWords(n)
    .toUpperCase()
    .split(/\s+/)
    .filter(Boolean);
}

export interface NumberGroup {
  id: string;
  label: string;
  subtitle: string;
  min: number;
  max: number;
  color: string;
}

export const NUMBER_GROUPS: NumberGroup[] = [
  { id: '1-10', label: '1 – 10', subtitle: 'First counting', min: 1, max: 10, color: '#E82E3B' },
  { id: '11-20', label: '11 – 20', subtitle: 'Basic counting', min: 11, max: 20, color: '#1995EC' },
  { id: '21-50', label: '21 – 50', subtitle: 'Beginner numbers', min: 21, max: 50, color: '#F27B35' },
  { id: '51-100', label: '51 – 100', subtitle: 'Extended counting', min: 51, max: 100, color: '#7EB83E' },
  { id: '101-200', label: '101 – 200', subtitle: 'Hundreds intro', min: 101, max: 200, color: '#9B5DE5' },
  { id: '201-500', label: '201 – 500', subtitle: 'Intermediate', min: 201, max: 500, color: '#E85D75' },
  { id: '501-1000', label: '501 – 1000', subtitle: 'Big numbers!', min: 501, max: 1000, color: '#00A6A6' },
];

export function getCountingTheme(n: number): { artKey: string; label: string } {
  const mod = n % 5;
  switch (mod) {
    case 1:
      return { artKey: 'apple', label: n === 1 ? 'apple' : 'apples' };
    case 2:
      return { artKey: 'ball', label: n === 1 ? 'ball' : 'balls' };
    case 3:
      return { artKey: 'star', label: n === 1 ? 'star' : 'stars' };
    case 4:
      return { artKey: 'flower', label: n === 1 ? 'flower' : 'flowers' };
    default:
      return { artKey: 'balloon', label: n === 1 ? 'balloon' : 'balloons' };
  }
}

// Hindi & Marathi digits display for multilingual kids (English numerals stay primary!)
const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
export function toDevanagariDigits(n: number): string {
  return String(n)
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? DEVANAGARI_DIGITS[Number(ch)] : ch))
    .join('');
}

const HI_BASIC: Record<number, string> = {
  1: 'एक', 2: 'दो', 3: 'तीन', 4: 'चार', 5: 'पाँच',
  6: 'छह', 7: 'सात', 8: 'आठ', 9: 'नौ', 10: 'दस',
  11: 'ग्यारह', 12: 'बारह', 13: 'तेरह', 14: 'चौदह', 15: 'पंद्रह',
  16: 'सोलह', 17: 'सत्रह', 18: 'अठारह', 19: 'उन्नीस', 20: 'बीस',
  100: 'एक सौ', 500: 'पाँच सौ', 1000: 'एक हज़ार',
};

const MR_BASIC: Record<number, string> = {
  1: 'एक', 2: 'दोन', 3: 'तीन', 4: 'चार', 5: 'पाच',
  6: 'सहा', 7: 'सात', 8: 'आठ', 9: 'नऊ', 10: 'दहा',
  11: 'अकरा', 12: 'बारा', 13: 'तेरा', 14: 'चौदा', 15: 'पंधरा',
  16: 'सोळा', 17: 'सतरा', 18: 'अठरा', 19: 'एकोणीस', 20: 'वीस',
  100: 'शंभर', 500: 'पाचशे', 1000: 'एक हजार',
};

export function getLocalizedNumberLabel(n: number, lang: 'en' | 'hi' | 'mr'): string | null {
  if (lang === 'hi') return HI_BASIC[n] ?? null;
  if (lang === 'mr') return MR_BASIC[n] ?? null;
  return null;
}
