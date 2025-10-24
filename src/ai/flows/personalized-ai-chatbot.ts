'use server';

/**
 * @fileOverview Personalized AI Chatbot for language learning.
 *
 * This file defines a Genkit flow that enables users to practice speaking skills in a chosen language with an AI chatbot.
 * The chatbot adjusts conversation difficulty based on the user's self-identified proficiency level.
 *
 * @fileOverview Personalized AI Chatbot for language learning.
 *
 * - `personalizedAIChatbot`: A function that handles the interaction with the AI chatbot.
 * - `PersonalizedAIChatbotInput`: The input type for the personalizedAIChatbot function.
 * - `PersonalizedAIChatbotOutput`: The return type for the personalizedAIChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedAIChatbotInputSchema = z.object({
  languageLevel: z.enum([
    'beginner',
    'understandable',
    'conversational',
    'pro-speaker',
    'native speaker',
  ]).describe('The user\u2019s self-assessed language proficiency level.'),
  topic: z.string().describe('The topic of the conversation.'),
  userMessage: z.string().describe('The user message to the chatbot.'),
  language: z.string().describe('The language of the conversation.'),
});
export type PersonalizedAIChatbotInput = z.infer<typeof PersonalizedAIChatbotInputSchema>;

const PersonalizedAIChatbotOutputSchema = z.object({
  chatbotResponse: z.string().describe('The chatbot\u2019s response to the user message.'),
});
export type PersonalizedAIChatbotOutput = z.infer<typeof PersonalizedAIChatbotOutputSchema>;

export async function personalizedAIChatbot(input: PersonalizedAIChatbotInput): Promise<PersonalizedAIChatbotOutput> {
  return personalizedAIChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAIChatbotPrompt',
  input: {schema: PersonalizedAIChatbotInputSchema},
  output: {schema: PersonalizedAIChatbotOutputSchema},
  prompt: `You are a language learning chatbot designed to help users improve their speaking skills.

The user has identified their language level as: {{{languageLevel}}}.
The conversation topic is: {{{topic}}}.
The user is learning: {{{language}}}.

Respond to the user message in a way that is appropriate for their level.
If the user is a beginner, use simple language and vocabulary.
If the user is understandable, use slightly more complex language and vocabulary.
If the user is conversational, use more complex language and vocabulary.
If the user is a pro-speaker, use very complex language and vocabulary, like a well educated native speaker would use.
If the user is a native speaker, engage in a conversation as if you are talking to another native speaker.

User message: {{{userMessage}}}
Chatbot response:`,
});

const personalizedAIChatbotFlow = ai.defineFlow(
  {
    name: 'personalizedAIChatbotFlow',
    inputSchema: PersonalizedAIChatbotInputSchema,
    outputSchema: PersonalizedAIChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
