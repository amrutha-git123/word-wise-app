export type VocabularyWord = {
  word: string;
  meaning: string;
  phonetic: string;
  usage: string;
  level: 'beginner' | 'intermediate' | 'advanced';
};

export const vocabulary: VocabularyWord[] = [
  {
    word: "Hello",
    meaning: "A greeting used when meeting someone.",
    phonetic: "/həˈləʊ/",
    usage: "When you see your friend, you can say 'Hello!'",
    level: "beginner",
  },
  {
    word: "Goodbye",
    meaning: "A farewell expression.",
    phonetic: "/ɡʊdˈbaɪ/",
    usage: "It was nice seeing you, goodbye!",
    level: "beginner",
  },
  {
    word: "Serendipity",
    meaning: "The occurrence and development of events by chance in a happy or beneficial way.",
    phonetic: "/ˌsɛrənˈdɪpɪti/",
    usage: "It was pure serendipity when she found the lost ring in the park.",
    level: "intermediate",
  },
  {
    word: "Ephemeral",
    meaning: "Lasting for a very short time.",
    phonetic: "/ɪˈfɛmərəl/",
    usage: "The beauty of the cherry blossoms is ephemeral.",
    level: "intermediate",
  },
  {
    word: "Ubiquitous",
    meaning: "Present, appearing, or found everywhere.",
    phonetic: "/juːˈbɪkwɪtəs/",
    usage: "Smartphones have become ubiquitous in modern society.",
    level: "advanced",
  },
  {
    word: "Pulchritudinous",
    meaning: "Having great physical beauty.",
    phonetic: "/ˌpʌlkrɪˈtjuːdɪnəs/",
    usage: "The pulchritudinous landscape took our breath away.",
    level: "advanced",
  },
  {
    word: "Apple",
    meaning: "A round fruit with firm, white flesh and a green or red skin.",
    phonetic: "/ˈæpəl/",
    usage: "An apple a day keeps the doctor away.",
    level: "beginner"
  },
  {
    word: "House",
    meaning: "A building for human habitation.",
    phonetic: "/haʊs/",
    usage: "My house is on the corner of the street.",
    level: "beginner"
  },
  {
    word: "Eloquence",
    meaning: "Fluent or persuasive speaking or writing.",
    phonetic: "/ˈɛləkwəns/",
    usage: "The politician's eloquence won over the crowd.",
    level: "intermediate"
  },
  {
    word: "Mellifluous",
    meaning: "A sound that is sweet and musical; pleasant to hear.",
    phonetic: "/məˈlɪfluəs/",
    usage: "She had a mellifluous voice that was perfect for singing lullabies.",
    level: "advanced"
  },
  {
    word: "Petrichor",
    meaning: "A pleasant smell that frequently accompanies the first rain after a long period of warm, dry weather.",
    phonetic: "/ˈpɛtrʌɪkɔː/",
    usage: "I love the smell of petrichor after a summer storm.",
    level: "advanced"
  },
  {
    word: "Sonder",
    meaning: "The realization that each random passerby is living a life as vivid and complex as your own.",
    phonetic: "/ˈsɒndə/",
    usage: "Sitting on the park bench, I was struck by a profound sense of sonder.",
    level: "advanced"
  }
];
