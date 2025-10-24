"use server";

import { dictionaryLookup, DictionaryLookupInput } from "@/ai/flows/dictionary-lookup";

export async function getDictionaryInfo(word: string) {
  try {
    const input: DictionaryLookupInput = { word };
    const response = await dictionaryLookup(input);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error getting dictionary info:", error);
    return { success: false, error: "Failed to get definition from AI. Please try again." };
  }
}
