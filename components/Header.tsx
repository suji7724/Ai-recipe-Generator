import React from 'react';

type AppMode = 'generate' | 'discover';

interface HeaderProps {
    mode: AppMode;
    setMode: (mode: AppMode) => void;
}

const Header: React.FC<HeaderProps> = ({ mode, setMode }) => {
    const activeTabClass = "bg-white text-emerald-600 shadow-md";
    const inactiveTabClass = "bg-transparent text-gray-500 hover:bg-white/60 hover:text-emerald-700";

    return (
        <header className="text-center p-4 md:p-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight">
                AI Recipe Generator
            </h1>
            <p className="mt-2 text-lg text-gray-600">
                Your Culinary Assistant
            </p>
            <div className="mt-8 flex justify-center">
                <div className="bg-gray-200 rounded-full p-1.5 flex items-center space-x-2">
                    <button
                        onClick={() => setMode('generate')}
                        className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${mode === 'generate' ? activeTabClass : inactiveTabClass}`}
                        aria-pressed={mode === 'generate'}
                    >
                        Generate from Ingredients
                    </button>
                    <button
                        onClick={() => setMode('discover')}
                        className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${mode === 'discover' ? activeTabClass : inactiveTabClass}`}
                        aria-pressed={mode === 'discover'}
                    >
                        Discover Recipes
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;