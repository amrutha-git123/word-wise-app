'use server';
/**
 * @fileOverview An AI-powered dictionary lookup flow.
 *
 * - dictionaryLookup - A function that fetches information about a word.
 */

import {ai} from '@/ai/genkit';
import {
  DictionaryLookupInput,
  DictionaryLookupInputSchema,
  DictionaryLookupOutputSchema,
  DictionaryLookupOutput,
} from '@/ai/schemas';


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
