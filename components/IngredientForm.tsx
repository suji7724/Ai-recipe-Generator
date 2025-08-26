import React, { useState } from 'react';

interface IngredientFormProps {
    onSubmit: (ingredients: string) => void;
    isLoading: boolean;
}

const MagicWandIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 4V2"/>
        <path d="M15 10V8"/>
        <path d="M15 16v-2"/>
        <path d="M15 22v-2"/>
        <path d="M19.6 6.4 18.2 5"/>
        <path d="M12.8 9.2 11.3 8"/>
        <path d="m6.4 19.6-1.4-1.4"/>
        <path d="m9.2 12.8-1.4-1.4"/>
        <path d="M4 15H2"/>
        <path d="M10 15H8"/>
        <path d="M16 15h-2"/>
        <path d="M22 15h-2"/>
        <path d="m18.2 19.6-1.4-1.4"/>
        <path d="m11.3 16-1.4-1.4"/>
        <path d="m6.4 6.4-1.4-1.4"/>
        <path d="M8 11.3 6.6 9.9"/>
        <path d="m19.6 18.2-1.4-1.4"/>
    </svg>
);


const IngredientForm: React.FC<IngredientFormProps> = ({ onSubmit, isLoading }) => {
    const [ingredients, setIngredients] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (ingredients.trim()) {
            onSubmit(ingredients.trim());
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                <label htmlFor="ingredients" className="block text-lg font-semibold text-gray-700 mb-2">
                    What ingredients do you have?
                </label>
                <p className="text-sm text-gray-500 mb-4">
                    Separate items with commas (e.g., chicken breast, tomatoes, garlic, olive oil).
                </p>
                <textarea
                    id="ingredients"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    placeholder="e.g., ground beef, onions, pasta, canned tomatoes..."
                    className="w-full h-32 p-4 border border-gray-300 rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-shadow duration-200 resize-none text-base disabled:bg-gray-200 disabled:text-gray-600 disabled:cursor-not-allowed"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading || !ingredients.trim()}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-emerald-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-300"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Creating Magic...
                        </>
                    ) : (
                        <>
                            <MagicWandIcon className="h-5 w-5"/>
                            Generate Recipe
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default IngredientForm;