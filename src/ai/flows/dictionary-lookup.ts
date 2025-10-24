'use server';
/**
 * @fileOverview An AI-powered dictionary lookup flow.
 *
 * - dictionaryLookup - A function that fetches information about a word.
 * - DictionaryLookupInput - The input type for the dictionaryLookup function.
 * - DictionaryLookupOutput - The return type for the dictionaryLookup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const DictionaryLookupInputSchema = z.object({
  word: z.string().describe('The word to look up.'),
});
export type DictionaryLookupInput = z.infer<typeof DictionaryLookupInputSchema>;

export const DictionaryLookupOutputSchema = z.object({
  word: z.string().describe('The word that was looked up, which might be a corrected version of the input.'),
  meaning: z.string().describe('The definition of the word.'),
  phonetic: z.string().describe('The phonetic transcription of the word (e.g., using IPA).'),
  usage: z.string().describe('An example sentence using the word.'),
  level: z.enum(['beginner', 'intermediate', 'advanced']).describe('The estimated difficulty level of the word.'),
});
export type DictionaryLookupOutput = z.infer<typeof DictionaryLookupOutputSchema>;

export async function dictionaryLookup(
  input: DictionaryLookupInput
): Promise<DictionaryLookupOutput> {
  return dictionaryLookupFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dictionaryLookupPrompt',
  input: {schema: DictionaryLookupInputSchema},
  output: {schema: DictionaryLookupOutputSchema},
  prompt: `You are an expert lexicographer. Provide a detailed definition for the given word.
If the user provides a misspelled word, correct it and provide the definition for the corrected word.
Reference the Oxford English Dictionary for your response.

Word: {{{word}}}
`,
});

const dictionaryLookupFlow = ai.defineFlow(
  {
    name: 'dictionaryLookupFlow',
    inputSchema: DictionaryLookupInputSchema,
    outputSchema: DictionaryLookupOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
