
import React, { useState } from 'react';
import { Recipe } from '../types';
import { generateRecipe } from '../services/geminiService';

interface RecipeGeneratorProps {
  setRecipe: (recipe: Recipe | null) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  isLoading: boolean;
}

const RecipeGenerator: React.FC<RecipeGeneratorProps> = ({ setRecipe, setIsLoading, setError, isLoading }) => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [currentIngredient, setCurrentIngredient] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [diet, setDiet] = useState('');

  const handleAddIngredient = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && currentIngredient.trim()) {
      e.preventDefault();
      if (!ingredients.includes(currentIngredient.trim())) {
        setIngredients([...ingredients, currentIngredient.trim()]);
      }
      setCurrentIngredient('');
    }
  };

  const removeIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ing => ing !== ingredientToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ingredients.length === 0) {
      setError("Please add at least one ingredient.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const recipeData = await generateRecipe({ ingredients, cuisine, diet });
      setRecipe(recipeData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="ingredients" className="block text-sm font-medium text-gray-700">
            Ingredients (press Enter to add)
          </label>
          <div className="mt-1">
            <input
              id="ingredients"
              type="text"
              value={currentIngredient}
              onChange={(e) => setCurrentIngredient(e.target.value)}
              onKeyDown={handleAddIngredient}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
              placeholder="e.g., chicken, tomatoes, rice"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {ingredients.map(ing => (
              <span key={ing} className="flex items-center bg-brand-secondary text-brand-dark text-sm font-medium px-2 py-1 rounded-full">
                {ing}
                <button
                  type="button"
                  onClick={() => removeIngredient(ing)}
                  className="ml-2 text-brand-primary hover:text-red-700 focus:outline-none"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="cuisine" className="block text-sm font-medium text-gray-700">
            Cuisine Type (optional)
          </label>
          <input
            id="cuisine"
            type="text"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
            placeholder="e.g., Italian, Mexican, any"
          />
        </div>

        <div>
          <label htmlFor="diet" className="block text-sm font-medium text-gray-700">
            Dietary Needs (optional)
          </label>
          <input
            id="diet"
            type="text"
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
            placeholder="e.g., vegetarian, gluten-free"
          />
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-brand-primary hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Creating Your Dish...' : 'Create My Dish'}
        </button>
      </form>
    </div>
  );
};

export default RecipeGenerator;
