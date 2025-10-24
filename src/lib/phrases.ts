export type Phrase = {
  phrase: string;
  meaning: string;
  type: 'quote' | 'idiom' | 'famous phrase';
};

export const phrases: Phrase[] = [
  {
    phrase: "The early bird catches the worm.",
    meaning: "The person who takes the earliest opportunity to do something will gain the advantage.",
    type: "idiom",
  },
  {
    phrase: "I think, therefore I am.",
    meaning: "A philosophical proof of existence based on the fact that someone capable of any form of thought necessarily exists.",
    type: "quote",
  },
  {
    phrase: "E.T. phone home.",
    meaning: "A famous line from the movie E.T. the Extra-Terrestrial.",
    type: "famous phrase",
  },
  {
    phrase: "A penny for your thoughts.",
    meaning: "A way of asking what someone is thinking.",
    type: "idiom",
  },
  {
    phrase: "The only thing we have to fear is fear itself.",
    meaning: "A famous line from Franklin D. Roosevelt's inaugural address, suggesting that fear is the most debilitating of all emotions.",
    type: "quote",
  },
  {
    phrase: "May the Force be with you.",
    meaning: "A signature line from the Star Wars films, used to wish an individual or group good luck or good will.",
    type: "famous phrase",
  }
];
