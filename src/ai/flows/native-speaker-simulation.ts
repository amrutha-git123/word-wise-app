'use server';

/**
 * @fileOverview Provides feedback and suggestions to users on their responses during conversations with an AI chatbot.
 *
 * - nativeSpeakerSimulation - A function that enhances user's spoken language to sound more like a native speaker.
 * - NativeSpeakerSimulationInput - The input type for the nativeSpeakerSimulation function.
 * - NativeSpeakerSimulationOutput - The return type for the nativeSpeakerSimulation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NativeSpeakerSimulationInputSchema = z.object({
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

const NativeSpeakerSimulationOutputSchema = z.object({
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
