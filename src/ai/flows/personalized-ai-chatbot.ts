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
 */

import {ai} from '@/ai/genkit';
import {
  PersonalizedAIChatbotInput,
  PersonalizedAIChatbotInputSchema,
  PersonalizedAIChatbotOutput,
  PersonalizedAIChatbotOutputSchema,
} from '@/ai/schemas';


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
