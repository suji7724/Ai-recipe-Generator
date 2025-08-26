import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import IngredientForm from './components/IngredientForm';
import RecipeSearch from './components/RecipeSearch';
import RecipeCard from './components/RecipeCard';
import ErrorMessage from './components/ErrorMessage';
import WelcomePlaceholder from './components/WelcomePlaceholder';
import { generateRecipe, searchForRecipe } from './services/geminiService';
import type { Recipe } from './types';

type AppMode = 'generate' | 'discover';

const App: React.FC = () => {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [mode, setMode] = useState<AppMode>('generate');

    const handleRecipeRequest = useCallback(async (requestFn: () => Promise<Recipe[]>) => {
        setIsLoading(true);
        setError(null);
        setRecipes([]);
        try {
            const newRecipes = await requestFn();
            setRecipes(newRecipes);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleGenerateRecipe = useCallback((ingredients: string) => {
        handleRecipeRequest(() => generateRecipe(ingredients));
    }, [handleRecipeRequest]);
    
    const handleSearchRecipe = useCallback((query: string) => {
        handleRecipeRequest(() => searchForRecipe(query));
    }, [handleRecipeRequest]);


    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <main className="container mx-auto px-4 py-8">
                <Header mode={mode} setMode={setMode} />
                
                {mode === 'generate' ? (
                    <IngredientForm onSubmit={handleGenerateRecipe} isLoading={isLoading} />
                ) : (
                    <RecipeSearch onSearch={handleSearchRecipe} isLoading={isLoading} />
                )}

                <div className="mt-8">
                    {error && <ErrorMessage message={error} />}
                    <div className="space-y-8">
                        {recipes.map((recipe, index) => (
                            <RecipeCard key={index} recipe={recipe} />
                        ))}
                    </div>
                    {!isLoading && recipes.length === 0 && !error && <WelcomePlaceholder />}
                </div>
            </main>
        </div>
    );
};

export default App;