"use server";

import { personalizedAIChatbot } from "@/ai/flows/personalized-ai-chatbot";
import { nativeSpeakerSimulation } from "@/ai/flows/native-speaker-simulation";
import type { PersonalizedAIChatbotInput } from "@/ai/schemas";
import type { NativeSpeakerSimulationInput } from "@/ai/schemas";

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
