import React, { useState } from 'react';

interface RecipeSearchProps {
    onSearch: (query: string) => void;
    isLoading: boolean;
}

const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const RecipeSearch: React.FC<RecipeSearchProps> = ({ onSearch, isLoading }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };
    
    const handleSuggestionClick = (suggestion: string) => {
        setQuery(suggestion);
        onSearch(suggestion);
    }

    const suggestions = ["Classic Pizza", "Chicken Salad", "Spaghetti Carbonara", "Vegan Chili"];

    return (
        <div className="w-full max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                <label htmlFor="recipe-search" className="block text-lg font-semibold text-gray-700 mb-2">
                    What would you like to cook?
                </label>
                 <p className="text-sm text-gray-500 mb-4">
                    Search for a specific dish like "Beef Stroganoff" or get ideas from the suggestions below.
                </p>
                <div className="relative">
                    <input
                        id="recipe-search"
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="e.g., Lasagna, Pad Thai, Chocolate Cake..."
                        className="w-full p-4 pr-12 border border-gray-300 rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-shadow duration-200 text-base disabled:bg-gray-200 disabled:cursor-not-allowed"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !query.trim()}
                        className="absolute inset-y-0 right-0 flex items-center justify-center w-12 text-gray-500 hover:text-emerald-600 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
                        aria-label="Search for recipes"
                    >
                        <SearchIcon className="h-6 w-6"/>
                    </button>
                </div>
                 <div className="mt-4 flex flex-wrap gap-2">
                    {suggestions.map(suggestion => (
                        <button
                            key={suggestion}
                            type="button"
                            onClick={() => handleSuggestionClick(suggestion)}
                            disabled={isLoading}
                            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full hover:bg-emerald-100 hover:text-emerald-800 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors duration-200"
                        >
                           {suggestion}
                        </button>
                    ))}
                </div>
            </form>
        </div>
    );
};

export default RecipeSearch;