export type VocabularyWord = {
  word: string;
  meaning: string;
  phonetic: string;
  usage: string;
  level: 'beginner' | 'intermediate' | 'advanced';
};

// This list is now used for games and word of the day, not the main dictionary.
export const vocabulary: VocabularyWord[] = [
    {
        "word": "Hello",
        "meaning": "A greeting used when meeting someone.",
        "phonetic": "/həˈloʊ/",
        "usage": "When you see your friend, you can say 'Hello!'",
        "level": "beginner"
    },
    {
        "word": "Goodbye",
        "meaning": "A farewell expression.",
        "phonetic": "/ˌɡʊdˈbaɪ/",
        "usage": "It was nice seeing you, goodbye!",
        "level": "beginner"
    },
    {
        "word": "Apple",
        "meaning": "A round fruit with firm, white flesh and a green or red skin.",
        "phonetic": "/ˈæpəl/",
        "usage": "An apple a day keeps the doctor away.",
        "level": "beginner"
    },
    {
        "word": "House",
        "meaning": "A building for human habitation.",
        "phonetic": "/haʊs/",
        "usage": "My house is on the corner of the street.",
        "level": "beginner"
    },
    {
        "word": "Book",
        "meaning": "A written or printed work consisting of pages glued or sewn together along one side and bound in covers.",
        "phonetic": "/bʊk/",
        "usage": "I am reading a very interesting book.",
        "level": "beginner"
    },
    {
        "word": "Water",
        "meaning": "A colorless, transparent, odorless liquid that forms the seas, lakes, rivers, and rain.",
        "phonetic": "/ˈwɔːtər/",
        "usage": "It's important to drink plenty of water.",
        "level": "beginner"
    },
    {
        "word": "Friend",
        "meaning": "A person with whom one has a bond of mutual affection.",
        "phonetic": "/frɛnd/",
        "usage": "She is my best friend.",
        "level": "beginner"
    },
    {
        "word": "Happy",
        "meaning": "Feeling or showing pleasure or contentment.",
        "phonetic": "/ˈhæpi/",
        "usage": "I'm so happy to see you!",
        "level": "beginner"
    },
    {
        "word": "Serendipity",
        "meaning": "The occurrence and development of events by chance in a happy or beneficial way.",
        "phonetic": "/ˌsɛrənˈdɪpɪti/",
        "usage": "It was pure serendipity when she found the lost ring in the park.",
        "level": "intermediate"
    },
    {
        "word": "Ephemeral",
        "meaning": "Lasting for a very short time.",
        "phonetic": "/ɪˈfɛmərəl/",
        "usage": "The beauty of the cherry blossoms is ephemeral.",
        "level": "intermediate"
    },
    {
        "word": "Eloquence",
        "meaning": "Fluent or persuasive speaking or writing.",
        "phonetic": "/ˈɛləkwəns/",
        "usage": "The politician's eloquence won over the crowd.",
        "level": "intermediate"
    },
    {
        "word": "Resilience",
        "meaning": "The capacity to recover quickly from difficulties; toughness.",
        "phonetic": "/rɪˈzɪlɪəns/",
        "usage": "Her resilience in the face of adversity was admirable.",
        "level": "intermediate"
    },
    {
        "word": "Diligent",
        "meaning": "Having or showing care and conscientiousness in one's work or duties.",
        "phonetic": "/ˈdɪlɪdʒənt/",
        "usage": "She is a very diligent student, always completing her homework on time.",
        "level": "intermediate"
    },
    {
        "word": "Myriad",
        "meaning": "A countless or extremely great number.",
        "phonetic": "/ˈmɪrɪəd/",
        "usage": "The night sky was filled with a myriad of stars.",
        "level": "intermediate"
    },
    {
        "word": "Ubiquitous",
        "meaning": "Present, appearing, or found everywhere.",
        "phonetic": "/juːˈbɪkwɪtəs/",
        "usage": "Smartphones have become ubiquitous in modern society.",
        "level": "advanced"
    },
    {
        "word": "Pulchritudinous",
        "meaning": "Having great physical beauty.",
        "phonetic": "/ˌpʌlkrɪˈtjuːdɪnəs/",
        "usage": "The pulchritudinous landscape took our breath away.",
        "level": "advanced"
    },
    {
        "word": "Mellifluous",
        "meaning": "A sound that is sweet and musical; pleasant to hear.",
        "phonetic": "/məˈlɪfluəs/",
        "usage": "She had a mellifluous voice that was perfect for singing lullabies.",
        "level": "advanced"
    },
    {
        "word": "Petrichor",
        "meaning": "A pleasant smell that frequently accompanies the first rain after a long period of warm, dry weather.",
        "phonetic": "/ˈpɛtrʌɪkɔː/",
        "usage": "I love the smell of petrichor after a summer storm.",
        "level": "advanced"
    },
    {
        "word": "Sonder",
        "meaning": "The realization that each random passerby is living a life as vivid and complex as your own.",
        "phonetic": "/ˈsɒndə/",
        "usage": "Sitting on the park bench, I was struck by a profound sense of sonder.",
        "level": "advanced"
    },
    {
        "word": "Proclivity",
        "meaning": "A tendency to choose or do something regularly; an inclination or predisposition toward a particular thing.",
        "phonetic": "/prəˈklɪvɪti/",
        "usage": "He has a proclivity for exaggeration.",
        "level": "advanced"
    },
    {
        "word": "Acquiesce",
        "meaning": "Accept something reluctantly but without protest.",
        "phonetic": "/ˌækwiˈɛs/",
        "usage": "She acquiesced to her boss's request, despite her reservations.",
        "level": "advanced"
    },
    {
        "word": "Surreptitious",
        "meaning": "Kept secret, especially because it would not be approved of.",
        "phonetic": "/ˌsʌrəpˈtɪʃəs/",
        "usage": "They carried on a surreptitious affair for years.",
        "level": "advanced"
    }
];
