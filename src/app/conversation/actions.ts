"use server";

import { personalizedAIChatbot, PersonalizedAIChatbotInput } from "@/ai/flows/personalized-ai-chatbot";
import { nativeSpeakerSimulation, NativeSpeakerSimulationInput } from "@/ai/flows/native-speaker-simulation";
import { textToSpeech } from "@/ai/flows/text-to-speech";

export async function getChatbotResponse(input: PersonalizedAIChatbotInput) {
  try {
    const response = await personalizedAIChatbot(input);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error getting chatbot response:", error);
    return { success: false, error: "Failed to get response from AI. Please try again." };
  }
}

export async function getImprovedResponse(input: NativeSpeakerSimulationInput) {
  try {
    const response = await nativeSpeakerSimulation(input);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error getting improved response:", error);
    return { success: false, error: "Failed to get suggestion from AI. Please try again." };
  }
}

export async function getAudio(text: string) {
  try {
    const response = await textToSpeech(text);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error getting audio:", error);
    return { success: false, error: "Failed to get audio from AI. Please try again." };
  }
}
