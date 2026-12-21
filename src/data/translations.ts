import { Language, LocalizedText, SectionId } from '../types';

export const APP_TITLE: LocalizedText = {
  en: 'Kids Learning & Fun World',
  hi: 'बच्चों की मज़ेदार दुनिया',
  mr: 'मुलांचे आनंदी शिकण्याचे जग',
};

export const WELCOME_SPEECH: LocalizedText = {
  en: "Hello little friend! Welcome to our learning world! Let's play and learn together!",
  hi: 'नमस्ते नन्हे दोस्त! हमारी सीखने की दुनिया में आपका स्वागत है! चलो साथ में खेलें और सीखें!',
  mr: 'नमस्कार छोट्या मित्रा! आपल्या शिकण्याच्या जगात तुमचे स्वागत आहे! चला एकत्र खेळूया आणि शिकूया!',
};

export const UI_TEXT = {
  startPlaying: { en: 'Start Playing', hi: 'खेलना शुरू करें', mr: 'खेळायला सुरुवात करा' },
  home: { en: 'Home', hi: 'होम', mr: 'मुख्य' },
  parents: { en: 'Parents', hi: 'माता-पिता', mr: 'पालक' },
  rewards: { en: 'Stickers', hi: 'स्टिकर', mr: 'स्टिकर्स' },
  replay: { en: 'Hear Again', hi: 'फिर सुनें', mr: 'पुन्हा ऐका' },
  next: { en: 'Next', hi: 'आगे', mr: 'पुढे' },
  prev: { en: 'Back', hi: 'पीछे', mr: 'मागे' },
  letterName: { en: 'Letter Name', hi: 'अक्षर का नाम', mr: 'अक्षराचे नाव' },
  letterSound: { en: 'Phonics Sound', hi: 'ध्वनि सुनें', mr: 'आवाज ऐका' },
  countAlong: { en: 'Count Along', hi: 'साथ गिनें', mr: 'एकत्र मोजा' },
  greatJob: { en: 'Wow! Great job!', hi: 'वाह! बहुत बढ़िया!', mr: 'वाह! खूप छान!' },
  tryAgain: { en: 'Almost! Try one more time!', hi: 'शाबाश! फिर से कोशिश करो!', mr: 'शाब्बास! पुन्हा प्रयत्न कर!' },
  playAgain: { en: 'Play Again', hi: 'फिर से खेलें', mr: 'पुन्हा खेळा' },
  uppercase: { en: 'ABC', hi: 'ABC', mr: 'ABC' },
  lowercase: { en: 'abc', hi: 'abc', mr: 'abc' },
  screenTimeTitle: {
    en: 'Time for a happy stretch break!',
    hi: 'थोड़ा आराम करने का समय!',
    mr: 'थोडा विश्रांती घ्यायची वेळ!',
  },
  screenTimeBody: {
    en: 'You played and learned so wonderfully today. Ask a grown-up if you want more time.',
    hi: 'आज आपने बहुत अच्छे से सीखा! और खेलने के लिए मम्मी-पापा से पूछें।',
    mr: 'आज तू खूप छान शिकलास! अजून खेळण्यासाठी आई-बाबांना विचार.',
  },
};

export interface SectionCardInfo {
  id: SectionId;
  title: LocalizedText;
  intro: string;
  color: string;
  bgTint: string;
  artKey: string;
}

export const SECTIONS: SectionCardInfo[] = [
  {
    id: 'abc',
    title: { en: 'ABC Alphabet', hi: 'ABC वर्णमाला', mr: 'ABC मुळाक्षरे' },
    intro: "Let's learn the alphabet from A to Z!",
    color: '#E82E3B',
    bgTint: '#FFEBEF',
    artKey: 'apple',
  },
  {
    id: 'numbers',
    title: { en: 'Numbers 1–1000', hi: 'गिनती 1–1000', mr: 'अंक 1–1000' },
    intro: "Let's count together from one to one thousand!",
    color: '#1995EC',
    bgTint: '#E6F4FF',
    artKey: 'ball',
  },
  {
    id: 'words',
    title: { en: 'Learn Words', hi: 'नए शब्द सीखें', mr: 'नवीन शब्द शिका' },
    intro: "Let's discover fun everyday words!",
    color: '#F27B35',
    bgTint: '#FFF1E6',
    artKey: 'house',
  },
  {
    id: 'fruits',
    title: { en: 'Fruits & Veggies', hi: 'फल और सब्ज़ियाँ', mr: 'फळे आणि भाज्या' },
    intro: 'Yummy fruits and healthy vegetables!',
    color: '#7EB83E',
    bgTint: '#EEF8E2',
    artKey: 'mango',
  },
  {
    id: 'animals',
    title: { en: 'Animals & Birds', hi: 'जानवर और पक्षी', mr: 'प्राणी आणि पक्षी' },
    intro: 'Meet friendly animals and hear their sounds!',
    color: '#E8832E',
    bgTint: '#FFF3E0',
    artKey: 'cat',
  },
  {
    id: 'colours',
    title: { en: 'Colours & Shapes', hi: 'रंग और आकार', mr: 'रंग आणि आकार' },
    intro: 'Bright colours and playful shapes!',
    color: '#9B5DE5',
    bgTint: '#F4ECFF',
    artKey: 'rainbow',
  },
  {
    id: 'rhymes',
    title: { en: 'Nursery Rhymes', hi: 'बाल गीत', mr: 'बडबड गीते' },
    intro: "Let's sing joyful nursery rhymes together!",
    color: '#E84A7F',
    bgTint: '#FFEAF2',
    artKey: 'star',
  },
  {
    id: 'poems',
    title: { en: 'Poems & Songs', hi: 'कविताएँ और गाने', mr: 'कविता आणि गाणी' },
    intro: 'Listen and sing along to cheerful poems!',
    color: '#00A6A6',
    bgTint: '#E2F8F8',
    artKey: 'xylophone',
  },
  {
    id: 'bedtime',
    title: { en: 'Bedtime Lullabies', hi: 'लोरी और नींद गीत', mr: 'अंगाई गीते' },
    intro: 'Peaceful lullabies and gentle night music.',
    color: '#344E8F',
    bgTint: '#E8EEFA',
    artKey: 'moon',
  },
  {
    id: 'games',
    title: { en: 'Fun Learning Games', hi: 'मज़ेदार खेल', mr: 'मजेदार खेळ' },
    intro: 'Play eight happy learning games and win stars!',
    color: '#FF9F1C',
    bgTint: '#FFF5DC',
    artKey: 'kite',
  },
  {
    id: 'stories',
    title: { en: 'Stories for Kids', hi: 'बच्चों की कहानियाँ', mr: 'मुलांच्या गोष्टी' },
    intro: 'Read magical little stories with smiling friends!',
    color: '#6C5CE7',
    bgTint: '#EFEBFF',
    artKey: 'book',
  },
];

export function t(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en;
}
