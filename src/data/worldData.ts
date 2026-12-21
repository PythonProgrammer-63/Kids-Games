import { LearningItem } from '../types';

export const ANIMALS_DATA: LearningItem[] = [
  // Domestic Animals
  { id: 'cow', name: 'Cow', hi: 'गाय', mr: 'गाय', category: 'Domestic', color: '#8D6E63', artKey: 'cow', soundLabel: 'Moo!', soundType: 'moo', sentence: 'This is a cow. The cow says moo!', fact: 'Cows give us yummy milk to drink.' },
  { id: 'buffalo', name: 'Buffalo', hi: 'भैंस', mr: 'म्हैस', category: 'Domestic', color: '#546E7A', artKey: 'buffalo', soundLabel: 'Mmm!', soundType: 'moo', sentence: 'This is a buffalo. It loves cool water.', fact: 'Buffaloes enjoy splashing in muddy ponds.' },
  { id: 'dog', name: 'Dog', hi: 'कुत्ता', mr: 'कुत्रा', category: 'Domestic', color: '#B07244', artKey: 'dog', soundLabel: 'Woof!', soundType: 'woof', sentence: 'This is a dog. The dog says woof woof!', fact: 'Dogs wag their tails when they are happy.' },
  { id: 'cat', name: 'Cat', hi: 'बिल्ली', mr: 'मांजर', category: 'Domestic', color: '#F27B35', artKey: 'cat', soundLabel: 'Meow!', soundType: 'meow', sentence: 'This is a cat. The cat says meow!', fact: 'Cats purr softly when they feel cozy.' },
  { id: 'goat', name: 'Goat', hi: 'बकरी', mr: 'शेळी', category: 'Domestic', color: '#A1887F', artKey: 'goat', soundLabel: 'Baa!', soundType: 'baa', sentence: 'This is a goat. The goat says baa!', fact: 'Goats love munching crunchy green leaves.' },
  { id: 'sheep', name: 'Sheep', hi: 'भेड़', mr: 'मेंढी', category: 'Domestic', color: '#78909C', artKey: 'sheep', soundLabel: 'Baa!', soundType: 'baa', sentence: 'This is a sheep. The sheep has fluffy wool!', fact: 'Soft wool keeps us warm in winter.' },
  { id: 'horse', name: 'Horse', hi: 'घोड़ा', mr: 'घोडा', category: 'Domestic', color: '#9C5C34', artKey: 'horse', soundLabel: 'Neigh!', soundType: 'trumpet', sentence: 'This is a horse. The horse runs fast!', fact: 'Horses can even sleep standing up.' },

  // Wild Animals
  { id: 'lion', name: 'Lion', hi: 'शेर', mr: 'सिंह', category: 'Wild', color: '#E69B1E', artKey: 'lion', soundLabel: 'Roar!', soundType: 'roar', sentence: 'This is a lion. The lion says roar!', fact: 'Lions are called the king of the jungle.' },
  { id: 'tiger', name: 'Tiger', hi: 'बाघ', mr: 'वाघ', category: 'Wild', color: '#EA6F1E', artKey: 'tiger', soundLabel: 'Grrr!', soundType: 'roar', sentence: 'This is a tiger. Look at its stripes!', fact: 'Every tiger has its own unique stripe pattern.' },
  { id: 'elephant', name: 'Elephant', hi: 'हाथी', mr: 'हत्ती', category: 'Wild', color: '#6E85B7', artKey: 'elephant', soundLabel: 'Pawoo!', soundType: 'trumpet', sentence: 'This is an elephant with a long trunk!', fact: 'Elephants use their trunks to sip water.' },
  { id: 'giraffe', name: 'Giraffe', hi: 'जिराफ़', mr: 'जिराफ', category: 'Wild', color: '#D49A2A', artKey: 'giraffe', soundLabel: 'Hum!', soundType: 'baa', sentence: 'This is a giraffe. It has a very long neck!', fact: 'Giraffes reach the highest tree leaves.' },
  { id: 'zebra', name: 'Zebra', hi: 'ज़ेबरा', mr: 'झेब्रा', category: 'Wild', color: '#4A5568', artKey: 'zebra', soundLabel: 'Bark!', soundType: 'woof', sentence: 'This is a zebra in black and white stripes.', fact: 'Zebras love running together in herds.' },
  { id: 'monkey', name: 'Monkey', hi: 'बंदर', mr: 'माकड', category: 'Wild', color: '#9F6A3B', artKey: 'monkey', soundLabel: 'Ooh ooh!', soundType: 'chirp', sentence: 'This is a playful monkey swinging on trees!', fact: 'Monkeys love sweet bananas.' },
  { id: 'bear', name: 'Bear', hi: 'भालू', mr: 'अस्वल', category: 'Wild', color: '#795548', artKey: 'bear', soundLabel: 'Grr!', soundType: 'roar', sentence: 'This is a cuddly bear who loves berries.', fact: 'Bears take long cozy naps in winter.' },

  // Birds
  { id: 'parrot', name: 'Parrot', hi: 'तोता', mr: 'पोपट', category: 'Birds', color: '#5DBB3B', artKey: 'parrot', soundLabel: 'Squawk!', soundType: 'chirp', sentence: 'This is a green parrot. It loves to talk!', fact: 'Parrots can copy funny words and sounds.' },
  { id: 'peacock', name: 'Peacock', hi: 'मोर', mr: 'मोर', category: 'Birds', color: '#00897B', artKey: 'peacock', soundLabel: 'May-awe!', soundType: 'chirp', sentence: 'This is a peacock with rainbow feathers!', fact: 'Peacocks dance joyfully in the rain.' },
  { id: 'sparrow', name: 'Sparrow', hi: 'गौरैया', mr: 'चिमणी', category: 'Birds', color: '#8D6E63', artKey: 'sparrow', soundLabel: 'Chirp!', soundType: 'chirp', sentence: 'This is a tiny sparrow. Chirp chirp!', fact: 'Sparrows build cozy nests near homes.' },
  { id: 'crow', name: 'Crow', hi: 'कौआ', mr: 'कावळा', category: 'Birds', color: '#37474F', artKey: 'crow', soundLabel: 'Caw caw!', soundType: 'quack', sentence: 'This is a clever crow. Caw caw!', fact: 'Crows are very smart little birds.' },
  { id: 'eagle', name: 'Eagle', hi: 'गरुड़', mr: 'गरुड', category: 'Birds', color: '#6D4C41', artKey: 'eagle', soundLabel: 'Screech!', soundType: 'chirp', sentence: 'This is an eagle soaring high in the sky!', fact: 'Eagles have super sharp eyesight.' },
  { id: 'duck', name: 'Duck', hi: 'बत्तख', mr: 'बदक', category: 'Birds', color: '#F5B014', artKey: 'duck', soundLabel: 'Quack!', soundType: 'quack', sentence: 'This is a yellow duck. Quack quack!', fact: 'Ducks have webbed feet to swim smoothly.' },
];

export const FRUITS_VEGGIES_DATA: LearningItem[] = [
  // Fruits
  { id: 'apple', name: 'Apple', hi: 'सेब', mr: 'सफरचंद', category: 'Fruits', color: '#E82E3B', artKey: 'apple', sentence: 'This is a red apple. Sweet and crunchy!' },
  { id: 'banana', name: 'Banana', hi: 'केला', mr: 'केळे', category: 'Fruits', color: '#F4C430', artKey: 'banana', sentence: 'This is a yellow banana. Easy to peel and eat!' },
  { id: 'mango', name: 'Mango', hi: 'आम', mr: 'आंबा', category: 'Fruits', color: '#F5A623', artKey: 'mango', sentence: 'This is a golden mango. The king of fruits!' },
  { id: 'orange', name: 'Orange', hi: 'संतरा', mr: 'संत्रे', category: 'Fruits', color: '#F57C00', artKey: 'orange', sentence: 'This is a juicy orange. Full of sunshine!' },
  { id: 'grapes', name: 'Grapes', hi: 'अंगूर', mr: 'द्राक्षे', category: 'Fruits', color: '#8E44AD', artKey: 'grapes', sentence: 'These are purple grapes. Pop, pop, yummy!' },
  { id: 'watermelon', name: 'Watermelon', hi: 'तरबूज़', mr: 'कलिंगड', category: 'Fruits', color: '#E84A5F', artKey: 'watermelon', sentence: 'This is a cool green and red watermelon!' },
  { id: 'strawberry', name: 'Strawberry', hi: 'स्ट्रॉबेरी', mr: 'स्ट्रॉबेरी', category: 'Fruits', color: '#E53955', artKey: 'strawberry', sentence: 'This is a sweet red strawberry with tiny seeds!' },
  { id: 'pineapple', name: 'Pineapple', hi: 'अनानास', mr: 'अननस', category: 'Fruits', color: '#E59F10', artKey: 'pineapple', sentence: 'This is a pineapple wearing a leafy crown!' },

  // Vegetables
  { id: 'tomato', name: 'Tomato', hi: 'टमाटर', mr: 'टोमॅटो', category: 'Vegetables', color: '#E53935', artKey: 'tomato', sentence: 'This is a bright red tomato. Round and juicy!' },
  { id: 'potato', name: 'Potato', hi: 'आलू', mr: 'बटाटा', category: 'Vegetables', color: '#B08968', artKey: 'potato', sentence: 'This is a friendly brown potato from the soil.' },
  { id: 'onion', name: 'Onion', hi: 'प्याज़', mr: 'कांदा', category: 'Vegetables', color: '#AB47BC', artKey: 'onion', sentence: 'This is a pink onion with crunchy layers!' },
  { id: 'carrot', name: 'Carrot', hi: 'गाजर', mr: 'गाजर', category: 'Vegetables', color: '#F57C00', artKey: 'carrot', sentence: 'This is an orange carrot. Rabbits love it!' },
  { id: 'cabbage', name: 'Cabbage', hi: 'पत्तागोभी', mr: 'कोबी', category: 'Vegetables', color: '#66BB6A', artKey: 'cabbage', sentence: 'This is a green cabbage wrapped in leaves!' },
  { id: 'brinjal', name: 'Brinjal', hi: 'बैंगन', mr: 'वांगे', category: 'Vegetables', color: '#6A1B9A', artKey: 'brinjal', sentence: 'This is a shiny purple brinjal with a green cap!' },
  { id: 'cucumber', name: 'Cucumber', hi: 'खीरा', mr: 'काकडी', category: 'Vegetables', color: '#43A047', artKey: 'cucumber', sentence: 'This is a cool green cucumber. Snap and crunch!' },
];

export const COLOURS_DATA: LearningItem[] = [
  { id: 'red', name: 'Red', hi: 'लाल', mr: 'लाल', category: 'Colours', color: '#E82E3B', hex: '#E82E3B', artKey: 'apple', sentence: 'Red! Like a shiny red apple.' },
  { id: 'blue', name: 'Blue', hi: 'नीला', mr: 'निळा', category: 'Colours', color: '#1995EC', hex: '#1995EC', artKey: 'ball', sentence: 'Blue! Like a bouncing blue ball and the sky.' },
  { id: 'green', name: 'Green', hi: 'हरा', mr: 'हिरवा', category: 'Colours', color: '#64B238', hex: '#64B238', artKey: 'parrot', sentence: 'Green! Like a happy parrot and soft grass.' },
  { id: 'yellow', name: 'Yellow', hi: 'पीला', mr: 'पिवळा', category: 'Colours', color: '#F5C400', hex: '#F5C400', artKey: 'sun', sentence: 'Yellow! Like the warm smiling sun.' },
  { id: 'orange', name: 'Orange', hi: 'नारंगी', mr: 'केशरी', category: 'Colours', color: '#F57C00', hex: '#F57C00', artKey: 'orange', sentence: 'Orange! Like a sweet orange fruit.' },
  { id: 'pink', name: 'Pink', hi: 'गुलाबी', mr: 'गुलाबी', category: 'Colours', color: '#EC649D', hex: '#EC649D', artKey: 'flower', sentence: 'Pink! Like a pretty blooming flower.' },
  { id: 'purple', name: 'Purple', hi: 'बैंगनी', mr: 'जांभळा', category: 'Colours', color: '#8E44AD', hex: '#8E44AD', artKey: 'grapes', sentence: 'Purple! Like sweet little grapes.' },
  { id: 'black', name: 'Black', hi: 'काला', mr: 'काळा', category: 'Colours', color: '#2B2F36', hex: '#2B2F36', artKey: 'crow', sentence: 'Black! Like a clever crow and night sky.' },
  { id: 'white', name: 'White', hi: 'सफ़ेद', mr: 'पांढरा', category: 'Colours', color: '#8AA4B5', hex: '#FFFFFF', artKey: 'sheep', sentence: 'White! Like fluffy clouds and soft sheep.' },
  { id: 'brown', name: 'Brown', hi: 'भूरा', mr: 'तपकिरी', category: 'Colours', color: '#8D5B3C', hex: '#8D5B3C', artKey: 'bear', sentence: 'Brown! Like a cuddly teddy bear.' },
];

export const SHAPES_DATA: LearningItem[] = [
  { id: 'circle', name: 'Circle', hi: 'गोला', mr: 'वर्तुळ', category: 'Shapes', color: '#1995EC', shapeType: 'circle', artKey: 'shape-circle', sentence: 'Circle! Round and smooth like a ball.' },
  { id: 'square', name: 'Square', hi: 'वर्ग', mr: 'चौरस', category: 'Shapes', color: '#E82E3B', shapeType: 'square', artKey: 'shape-square', sentence: 'Square! Four equal sides like a window.' },
  { id: 'triangle', name: 'Triangle', hi: 'त्रिभुज', mr: 'त्रिकोण', category: 'Shapes', color: '#7EB83E', shapeType: 'triangle', artKey: 'shape-triangle', sentence: 'Triangle! Three pointy sides like a roof.' },
  { id: 'rectangle', name: 'Rectangle', hi: 'आयत', mr: 'आयत', category: 'Shapes', color: '#F27B35', shapeType: 'rectangle', artKey: 'shape-rectangle', sentence: 'Rectangle! Two long sides and two short sides like a book.' },
  { id: 'star', name: 'Star', hi: 'तारा', mr: 'चांदणी', category: 'Shapes', color: '#F5B700', shapeType: 'star', artKey: 'shape-star', sentence: 'Star! Five sparkling points high in the night sky.' },
  { id: 'heart', name: 'Heart', hi: 'दिल', mr: 'हृदय', category: 'Shapes', color: '#EC487F', shapeType: 'heart', artKey: 'shape-heart', sentence: 'Heart! A sweet shape that means I love you.' },
  { id: 'oval', name: 'Oval', hi: 'अंडाकार', mr: 'लंबगोल', category: 'Shapes', color: '#9B5DE5', shapeType: 'oval', artKey: 'shape-oval', sentence: 'Oval! Smooth and tall like a yummy egg.' },
  { id: 'diamond', name: 'Diamond', hi: 'हीरा', mr: 'चौकोन', category: 'Shapes', color: '#00A6A6', shapeType: 'diamond', artKey: 'shape-diamond', sentence: 'Diamond! Sparkly shape like a flying kite.' },
];

export const LEARN_WORDS_DATA: LearningItem[] = [
  // Home & Toys
  { id: 'w-house', name: 'House', hi: 'घर', mr: 'घर', category: 'Home', color: '#E05A47', artKey: 'house', sentence: 'House. We live and play happily in our house.' },
  { id: 'w-book', name: 'Book', hi: 'किताब', mr: 'पुस्तक', category: 'Home', color: '#6C5CE7', artKey: 'book', sentence: 'Book. Open a book to discover magical stories.' },
  { id: 'w-watch', name: 'Clock', hi: 'घड़ी', mr: 'घड्याळ', category: 'Home', color: '#5C6BC0', artKey: 'watch', sentence: 'Clock. Tick tock, it tells us the time.' },
  { id: 'w-umbrella', name: 'Umbrella', hi: 'छाता', mr: 'छत्री', category: 'Home', color: '#2E86DE', artKey: 'umbrella', sentence: 'Umbrella. Open it wide when raindrops fall.' },

  // Toys
  { id: 'w-ball', name: 'Ball', hi: 'गेंद', mr: 'चेंडू', category: 'Toys', color: '#1995EC', artKey: 'ball', sentence: 'Ball. Bounce, roll, and catch the ball!' },
  { id: 'w-kite', name: 'Kite', hi: 'पतंग', mr: 'पतंग', category: 'Toys', color: '#F27B35', artKey: 'kite', sentence: 'Kite. Watch your kite dance in the breeze.' },
  { id: 'w-balloon', name: 'Balloon', hi: 'गुब्बारा', mr: 'फुगा', category: 'Toys', color: '#EC487F', artKey: 'balloon', sentence: 'Balloon. Float up high in the bright sky!' },
  { id: 'w-xylo', name: 'Xylophone', hi: 'बाजा', mr: 'वाद्य', category: 'Toys', color: '#9B5DE5', artKey: 'xylophone', sentence: 'Xylophone. Make cheerful music with rainbow bars.' },
  { id: 'w-yoyo', name: 'Yo-Yo', hi: 'यो-यो', mr: 'यो-यो', category: 'Toys', color: '#E8B000', artKey: 'yoyo', sentence: 'Yo-Yo. It rolls down and pops back up!' },

  // Nature
  { id: 'w-sun', name: 'Sun', hi: 'सूरज', mr: 'सूर्य', category: 'Nature', color: '#F5B700', artKey: 'sun', sentence: 'Sun. The sunny yellow sun says good morning.' },
  { id: 'w-moon', name: 'Moon', hi: 'चाँद', mr: 'चंद्र', category: 'Nature', color: '#344E8F', artKey: 'moon', sentence: 'Moon. The sleepy moon glows softly at night.' },
  { id: 'w-star', name: 'Star', hi: 'तारा', mr: 'तारा', category: 'Nature', color: '#F5C400', artKey: 'star', sentence: 'Star. Twinkle twinkle little golden star!' },
  { id: 'w-flower', name: 'Flower', hi: 'फूल', mr: 'फूल', category: 'Nature', color: '#EC649D', artKey: 'flower', sentence: 'Flower. A lovely flower smells so fresh.' },
  { id: 'w-rainbow', name: 'Rainbow', hi: 'इंद्रधनुष', mr: 'इंद्रधनुष्य', category: 'Nature', color: '#9B5DE5', artKey: 'rainbow', sentence: 'Rainbow. Seven bright colours arch across the sky.' },

  // Vehicles & Fun
  { id: 'w-van', name: 'Van', hi: 'वैन', mr: 'गाडी', category: 'Travel', color: '#16A085', artKey: 'van', sentence: 'Van. Beep beep! Off we go in the van.' },
  { id: 'w-icecream', name: 'Ice Cream', hi: 'आइसक्रीम', mr: 'आईस्क्रीम', category: 'Treats', color: '#EC649D', artKey: 'icecream', sentence: 'Ice Cream. A yummy cool treat on a sunny day.' },
];
