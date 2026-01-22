
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { RouteOption, Location, Recommendation } from '../types';
import { locations } from '../data';

// FIX: Initialize GoogleGenAI unconditionally as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export interface AiRouteResult {
    route: RouteOption;
    groundingChunks: any[];
}


// This function uses Google Maps Grounding as requested.
export const getAiRouteSuggestion = async (
    origin: string, 
    destination: string, 
    userLocation: {latitude: number, longitude: number} | null
): Promise<AiRouteResult | null> => {
  const prompt = `
    You are a campus navigation assistant for UPM.
    A student wants to go from "${origin}" to "${destination}".
    Considering speed, safety (well-lit paths), and bus availability, generate the best multi-modal route.
    Use the provided tools to get up-to-date information.
    Return ONLY a single valid JSON object representing the best route. Do not include any other text or markdown formatting like \`\`\`json.
    The JSON object must have the following structure:
    {
      "id": number,
      "type": "Walking" | "Bus" | "Combined",
      "time": number,
      "distance": number,
      "safetyScore": number,
      "isAiRecommended": boolean,
      "reason": string,
      "steps": [
        { "instruction": string, "distance": string }
      ]
    }
  `;

  try {
    const config: any = {
      tools: [{googleMaps: {}}],
    };

    if (userLocation) {
        config.toolConfig = {
            retrievalConfig: {
                latLng: {
                    latitude: userLocation.latitude,
                    longitude: userLocation.longitude,
                }
            }
        };
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash", // Using gemini-2.5-flash for Maps Grounding
        contents: prompt,
        config,
    });
    
    const jsonString = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    if (jsonString) {
      const routeData = JSON.parse(jsonString.trim());
      return { route: routeData as RouteOption, groundingChunks };
    }
    return null;

  } catch (error) {
    console.error("Error fetching AI route suggestion:", error);
    return null;
  }
};

// This function now uses Google Search Grounding as requested.
export async function getAiLifestyleSuggestion(
    category: 'food' | 'study',
    origin: Location
): Promise<Recommendation | null> {
    const categoryQuery = category === 'food' 
        ? 'a highly-rated, affordable place to eat (e.g., a cafe, restaurant, or stall)' 
        : 'a quiet and convenient place to study';

    const prompt = `I'm a student at Universiti Putra Malaysia (UPM), currently near "${origin.name}". I'm looking for ${categoryQuery}. Use your search tool to find fresh, up-to-date information, recent reviews, or new popular spots on or very near campus. Give me a short, friendly recommendation. Just tell me the name of the place and why it's a good choice based on what you found.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview", // Using gemini-3-flash-preview for Search Grounding
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        const text = response.text;
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

        if (!text) return null;
        
        let googleMapsUrl: string | null = null;
        const originCoords = `${origin.coordinates.latitude},${origin.coordinates.longitude}`;

        // Priority 1: Find a known location from our DB in the AI's response text.
        const recommendedKnownLocation = locations.find(loc => text.toLowerCase().includes(loc.name.toLowerCase()));

        if (recommendedKnownLocation) {
            const destCoords = `${recommendedKnownLocation.coordinates.latitude},${recommendedKnownLocation.coordinates.longitude}`;
            googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${originCoords}&destination=${destCoords}&travelmode=walking`;
        } else {
            // Priority 2: Use grounded information from Google Search.
            // This is less precise as we use the name, but covers places not in our DB.
            const searchChunk = groundingChunks.find(c => c.web && c.web.title);
            if (searchChunk) {
                const destinationName = encodeURIComponent(searchChunk.web.title);
                googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${originCoords}&destination=${destinationName}`;
            }
        }

        return {
            title: `AI Suggestion: ${category === 'food' ? 'Food' : 'Study'} Spot`,
            reasoning: text,
            actionText: "Get Directions",
            googleMapsUrl: googleMapsUrl,
            groundingChunks: groundingChunks,
        };

    } catch (error) {
        console.error("Error fetching AI lifestyle suggestion:", error);
        return null;
    }
}