'use server';

/**
 * @fileOverview Provides feedback and suggestions to users on their responses during conversations with an AI chatbot.
 *
 * - nativeSpeakerSimulation - A function that enhances user's spoken language to sound more like a native speaker.
 */

import {ai} from '@/ai/genkit';
import {
  NativeSpeakerSimulationInput,
  NativeSpeakerSimulationInputSchema,
  NativeSpeakerSimulationOutput,
  NativeSpeakerSimulationOutputSchema,
} from '@/ai/schemas';


export async function nativeSpeakerSimulation(
  input: NativeSpeakerSimulationInput
): Promise<NativeSpeakerSimulationOutput> {
  return nativeSpeakerSimulationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'nativeSpeakerSimulationPrompt',
  input: {schema: NativeSpeakerSimulationInputSchema},
  output: {schema: NativeSpeakerSimulationOutputSchema},
  prompt: `You are an expert language tutor specializing in helping language learners sound like native speakers.

You will take the user's response and provide an improved response along with feedback and suggestions on how to sound more native-like.

Language: {{{language}}}
Topic: {{{topic}}}
User Response: {{{userResponse}}}

Improved Response:
Feedback:`, // The improved response and the feedback are in the same field in the prompt, the LLM will generate both
});

const nativeSpeakerSimulationFlow = ai.defineFlow(
  {
    name: 'nativeSpeakerSimulationFlow',
    inputSchema: NativeSpeakerSimulationInputSchema,
    outputSchema: NativeSpeakerSimulationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
