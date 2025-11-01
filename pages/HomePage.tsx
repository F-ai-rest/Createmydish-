
import React, { useState } from 'react';
import RecipeGenerator from '../components/RecipeGenerator';
import RecipeDisplay from '../components/RecipeDisplay';
import { Recipe } from '../types';

const HomePage: React.FC = () => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">
          Turn Your Ingredients into a <span className="text-brand-primary">Masterpiece</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Got a few items in your fridge? Tell us what you have, and our AI chef will whip up a unique recipe just for you.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2">
          <RecipeGenerator setRecipe={setRecipe} setIsLoading={setIsLoading} setError={setError} isLoading={isLoading} />
        </div>
        <div className="lg:col-span-3">
          <RecipeDisplay recipe={recipe} isLoading={isLoading} error={error} />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
