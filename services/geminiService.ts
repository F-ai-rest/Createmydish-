
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

interface RecipeParams {
  ingredients: string[];
  cuisine: string;
  diet: string;
}

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A creative and appealing name for the dish.",
    },
    description: {
      type: Type.STRING,
      description: "A short, enticing description of the dish (2-3 sentences).",
    },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "A specific ingredient with quantity, e.g., '1 cup of flour'."
      },
      description: "The list of ingredients for the recipe.",
    },
    instructions: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "A single, clear step in the cooking instructions."
      },
      description: "The step-by-step instructions to prepare the dish.",
    },
    image_prompt: {
        type: Type.STRING,
        description: "A short, descriptive prompt for a text-to-image model to generate a picture of the final dish.",
    }
  },
  required: ["title", "description", "ingredients", "instructions", "image_prompt"],
};

export const generateRecipe = async (params: RecipeParams): Promise<Recipe> => {
  const { ingredients, cuisine, diet } = params;

  const prompt = `
    You are a world-class, creative chef. Your task is to invent a new, delicious recipe based on a user's list of ingredients and preferences.

    User's available ingredients: ${ingredients.join(', ')}
    Requested cuisine style: ${cuisine || 'Any'}
    Dietary considerations: ${diet || 'None'}

    Please generate a complete recipe. Be creative and make it sound amazing. The instructions should be clear and easy for a home cook to follow.

    Provide your response in the specified JSON format.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    const recipeData = JSON.parse(jsonText);

    // Basic validation
    if (!recipeData.title || !Array.isArray(recipeData.ingredients) || !Array.isArray(recipeData.instructions)) {
      throw new Error("Invalid recipe format received from API.");
    }
    
    return recipeData as Recipe;

  } catch (error) {
    console.error("Error generating recipe:", error);
    throw new Error("Failed to generate recipe. The AI chef might be busy. Please try again.");
  }
};
