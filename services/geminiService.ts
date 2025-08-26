import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
    type: Type.OBJECT,
    properties: {
        recipeName: { type: Type.STRING, description: "The name of the recipe." },
        description: { type: Type.STRING, description: "A short, enticing description of the dish." },
        prepTime: { type: Type.STRING, description: "Preparation time, e.g., '15 minutes'." },
        cookTime: { type: Type.STRING, description: "Cooking time, e.g., '25 minutes'." },
        servings: { type: Type.STRING, description: "Number of servings, e.g., '4 servings'." },
        ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of all ingredients required for the recipe, including quantities."
        },
        instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Step-by-step instructions for preparing the dish."
        },
    },
    required: ["recipeName", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"],
};

const recipesSchema = {
    type: Type.ARRAY,
    items: recipeSchema
};

const getRecipesFromAI = async (prompt: string): Promise<Recipe[]> => {
     try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: recipesSchema,
                temperature: 0.8,
            },
        });

        const jsonText = response.text.trim();
        const recipesData = JSON.parse(jsonText);

        if (!Array.isArray(recipesData)) {
            throw new Error("Invalid recipe format received from API. Expected an array of recipes.");
        }

        return recipesData as Recipe[];

    } catch (error) {
        console.error("Error communicating with AI:", error);
        if (error instanceof Error) {
             throw new Error(`Failed to get a response from the AI: ${error.message}`);
        }
        throw new Error("An unknown error occurred while communicating with the AI.");
    }
}


export const generateRecipe = async (ingredientsList: string): Promise<Recipe[]> => {
    const prompt = `
        You are an expert chef. Create 2 or 3 different and creative recipe options using primarily the following ingredients: ${ingredientsList}.
        
        Your task is to:
        1.  Invent recipes that sound appealing and are distinct from each other.
        2.  You can assume common pantry staples like salt, pepper, oil, and water are available.
        3.  If a key ingredient is missing to make a complete meal, you can suggest adding one or two other common items.
        4.  Provide a full recipe for each option with a name, description, prep time, cook time, servings, a list of ingredients with quantities, and step-by-step instructions.
        5.  Return the response as a JSON array, where each element in the array is a complete recipe object following the schema. Do not include any text outside of the JSON structure.
    `;

    return getRecipesFromAI(prompt);
};

export const searchForRecipe = async (query: string): Promise<Recipe[]> => {
    const prompt = `
        You are an expert chef. Provide one or two detailed, high-quality recipe options for "${query}".

        Your task is to:
        1.  Find the most relevant and appealing recipe(s) for the given query.
        2.  Provide a full recipe for each option with a name, description, prep time, cook time, servings, a list of ingredients with quantities, and step-by-step instructions.
        3.  Return the response as a JSON array, where each element in the array is a complete recipe object following the schema. Do not include any text outside of the JSON structure.
    `;

    return getRecipesFromAI(prompt);
}