
import React from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
    recipe: Recipe;
}

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const UserGroupIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.184-1.268-.5-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.184-1.268.5-1.857m0 0a5.002 5.002 0 019 0m0 0a5 5 0 00-9 0m2-11a3 3 0 11-6 0 3 3 0 016 0zm-6 0a3 3 0 106 0 3 3 0 00-6 0z" />
    </svg>
);


const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
    return (
        <div className="w-full max-w-4xl mx-auto mt-8 mb-12 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden animate-fade-in">
            <div className="p-6 md:p-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">{recipe.recipeName}</h2>
                <p className="mt-2 text-gray-600">{recipe.description}</p>
                
                <div className="flex flex-wrap gap-4 md:gap-6 mt-6 border-t border-b border-gray-200 py-4">
                    <div className="flex items-center text-gray-700">
                        <ClockIcon />
                        <strong>Prep:</strong><span className="ml-1.5">{recipe.prepTime}</span>
                    </div>
                     <div className="flex items-center text-gray-700">
                        <ClockIcon />
                        <strong>Cook:</strong><span className="ml-1.5">{recipe.cookTime}</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                        <UserGroupIcon />
                        <strong>Servings:</strong><span className="ml-1.5">{recipe.servings}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
                    <div className="md:col-span-1">
                        <h3 className="text-xl font-semibold text-gray-800 mb-3 border-b-2 border-emerald-500 pb-2">Ingredients</h3>
                        <ul className="space-y-2 text-gray-700">
                            {recipe.ingredients.map((ingredient, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="text-emerald-500 mr-2 mt-1">&#10003;</span>
                                    <span>{ingredient}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="md:col-span-2">
                        <h3 className="text-xl font-semibold text-gray-800 mb-3 border-b-2 border-emerald-500 pb-2">Instructions</h3>
                        <ol className="space-y-4 text-gray-700">
                            {recipe.instructions.map((step, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="flex items-center justify-center bg-emerald-600 text-white rounded-full font-bold text-sm h-6 w-6 mr-3 flex-shrink-0">{index + 1}</span>
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
