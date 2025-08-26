import React from 'react';

const WelcomePlaceholder: React.FC = () => {
    return (
        <div className="w-full max-w-2xl mx-auto mt-8 text-center bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <svg className="mx-auto h-16 w-16 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l1.09 2.18L15 6l-2.18.91L12 9l-.91-2.18L9 6l2.18-.91L12 3zm9 11l1.09 2.18L24 15l-2.18.91L21 18l-.91-2.18L18 15l2.18-.91L21 12z" />
            </svg>
            <h3 className="mt-4 text-2xl font-semibold text-gray-800">Your Culinary Assistant Awaits</h3>
            <p className="mt-2 text-gray-600">
                Use the tabs above to <strong className="text-emerald-600">generate</strong> recipes from your ingredients or <strong className="text-emerald-600">discover</strong> a specific dish. Let's get cooking!
            </p>
        </div>
    );
};

export default WelcomePlaceholder;