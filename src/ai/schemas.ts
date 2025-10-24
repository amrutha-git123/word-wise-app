import {z} from 'genkit';

// Schema for dictionary-lookup.ts
export const DictionaryLookupInputSchema = z.object({
  word: z.string().describe('The word to look up.'),
});
export type DictionaryLookupInput = z.infer<typeof DictionaryLookupInputSchema>;

export const DictionaryLookupOutputSchema = z.object({
  word: z
    .string()
    .describe(
      'The word that was looked up, which might be a corrected version of the input.'
    ),
  meaning: z.string().describe('The definition of the word.'),
  phonetic: z
    .string()
    .describe('The phonetic transcription of the word (e.g., using IPA).'),
  usage: z.string().describe('An example sentence using the word.'),
  level: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('The estimated difficulty level of the word.'),
});
export type DictionaryLookupOutput = z.infer<
  typeof DictionaryLookupOutputSchema
>;


// Schema for native-speaker-simulation.ts
export const NativeSpeakerSimulationInputSchema = z.object({
  userResponse: z
    .string()
    .describe('The user response that needs improvement for native-like fluency.'),
  topic: z
    .string()
    .describe('The topic of the conversation to provide context for the response.'),
  language: z.string().describe('The language of the conversation.'),
});
export type NativeSpeakerSimulationInput = z.infer<
  typeof NativeSpeakerSimulationInputSchema
>;

export const NativeSpeakerSimulationOutputSchema = z.object({
  improvedResponse: z
    .string()
    .describe('The improved response that sounds more like a native speaker.'),
  feedback: z
    .string()
    .describe(
      'Feedback and suggestions on word choice, grammar, and pronunciation to sound more native-like.'
    ),
});
export type NativeSpeakerSimulationOutput = z.infer<
  typeof NativeSpeakerSimulationOutputSchema
>;

// Schema for personalized-ai-chatbot.ts
export const PersonalizedAIChatbotInputSchema = z.object({
  languageLevel: z.enum([
    'beginner',
    'understandable',
    'conversational',
    'pro-speaker',
    'native speaker',
  ]).describe('The user’s self-assessed language proficiency level.'),
  topic: z.string().describe('The topic of the conversation.'),
  userMessage: z.string().describe('The user message to the chatbot.'),
  language: z.string().describe('The language of the conversation.'),
});
export type PersonalizedAIChatbotInput = z.infer<typeof PersonalizedAIChatbotInputSchema>;

export const PersonalizedAIChatbotOutputSchema = z.object({
  chatbotResponse: z.string().describe('The chatbot’s response to the user message.'),
});
export type PersonalizedAIChatbotOutput = z.infer<typeof PersonalizedAIChatbotOutputSchema>;
