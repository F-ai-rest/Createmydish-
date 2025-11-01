
import React from 'react';
import { Recipe } from '../types';
import Spinner from './Spinner';

interface RecipeDisplayProps {
  recipe: Recipe | null;
  isLoading: boolean;
  error: string | null;
}

const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col justify-center items-center">
        <Spinner />
        <p className="mt-4 text-lg font-medium text-brand-dark">Our AI chef is thinking...</p>
        <p className="text-gray-500">This might take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg shadow-lg h-full flex flex-col justify-center">
        <p className="font-bold">Oops! Something went wrong.</p>
        <p>{error}</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col justify-center items-center text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V7.618a1 1 0 01.553-.894L9 4l6 3.106A1 1 0 0116 8v8.382a1 1 0 01-.553.894L9 20z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 15.5l-2-1" />
        </svg>
        <h3 className="mt-4 text-2xl font-serif text-brand-dark">Your Recipe Awaits</h3>
        <p className="mt-2 text-gray-500 max-w-sm">Fill out the form to the left, and a delicious, custom-made recipe will appear here.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg animate-fade-in">
      <img
        src={`https://picsum.photos/seed/${recipe.title.split(' ').join('-')}/800/400`}
        alt={recipe.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />
      <h2 className="text-3xl font-serif font-bold text-brand-primary mb-2">{recipe.title}</h2>
      <p className="text-gray-600 mb-6">{recipe.description}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <h3 className="text-xl font-bold font-serif border-b-2 border-brand-secondary pb-2 mb-3">Ingredients</h3>
          <ul className="space-y-2 list-disc list-inside text-gray-700">
            {recipe.ingredients.map((ing, index) => (
              <li key={index}>{ing}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-xl font-bold font-serif border-b-2 border-brand-secondary pb-2 mb-3">Instructions</h3>
          <ol className="space-y-4 text-gray-700">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="flex items-start">
                <span className="flex-shrink-0 bg-brand-primary text-white rounded-full h-6 w-6 text-sm flex items-center justify-center font-bold mr-3 mt-1">{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDisplay;
