import React, { useState } from 'react';
import { locations } from '../data';
import { Recommendation, Location } from '../types';
import { RecommendationEngine } from '../services/recommendationEngine';
import RecommendationCard from './RecommendationCard';
import { getAiLifestyleSuggestion } from '../services/geminiService';

const HomeScreen: React.FC = () => {
  const [origin, setOrigin] = useState<string>('');
  const [destination, setDestination] = useState<string>('');
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const engine = new RecommendationEngine();

  const handleRouteRequest = () => {
    if (!origin || !destination) {
      alert('Please select an origin and destination.');
      return;
    }
    const result = engine.suggestRoute(origin, destination);
    setIsLoading(true);
    setRecommendation(null);
    setTimeout(() => {
        setRecommendation(result);
        setIsLoading(false);
    }, 700); // Simulate AI thinking
  };

  const handleLifestyleRequest = async (category: 'food' | 'study') => {
    if (!origin) {
      alert('Please select your current location from the "Origin" dropdown first.');
      return;
    }
    const originLocation = locations.find(loc => loc.id === origin);
    if (!originLocation) {
        alert('Selected origin location not found.');
        return;
    }

    setIsLoading(true);
    setRecommendation(null);
    
    const result = await getAiLifestyleSuggestion(category, originLocation);
    
    if (result) {
        setRecommendation(result);
    } else {
        alert("Sorry, the AI couldn't generate a suggestion at this time.");
    }
    setIsLoading(false);
  };

  const renderLoader = () => (
    <div className="flex justify-center items-center p-8">
        <div className="w-8 h-8 border-4 border-red-200 border-t-red-500 rounded-full animate-spin"></div>
        <span className="ml-4 text-gray-500 dark:text-gray-400">AI is thinking...</span>
    </div>
  );

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-lg">
        {/* Navigation Section */}
        <div className="space-y-3">
          <h2 className="font-bold text-lg text-gray-800 dark:text-white">Where are you going?</h2>
          <select value={origin} onChange={(e) => setOrigin(e.target.value)} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-red-500 focus:border-red-500">
            <option value="">Select Origin</option>
            {locations.map(loc => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
          </select>
          <select value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-red-500 focus:border-red-500">
            <option value="">Select Destination</option>
            {locations.map(loc => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
          </select>
        </div>
        
        {/* Lifestyle Section */}
        <div className="mt-6">
          <h2 className="font-bold text-lg text-gray-800 dark:text-white">What do you need?</h2>
          <div className="flex space-x-2 mt-2">
            <button onClick={() => handleLifestyleRequest('food')} className="flex-1 text-sm font-semibold py-2 px-3 bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 rounded-lg">Find Food</button>
            <button onClick={() => handleLifestyleRequest('study')} className="flex-1 text-sm font-semibold py-2 px-3 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:blue-red-400 rounded-lg">Find Study Spot</button>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6">
            <button
                onClick={handleRouteRequest}
                className="w-full text-white font-bold py-3 px-4 rounded-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg"
            >
                Get Suggestion
            </button>
        </div>
      </div>
      
      {/* Recommendation Output */}
      <div className="mt-6">
        {isLoading && renderLoader()}
        {recommendation && <RecommendationCard recommendation={recommendation} />}
      </div>
    </div>
  );
};

export default HomeScreen;