
import React from 'react';
import { Recommendation } from '../types';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
  const { groundingChunks = [] } = recommendation;
  const mapChunks = groundingChunks.filter(c => c.maps && c.maps.uri);
  const webChunks = groundingChunks.filter(c => c.web && c.web.uri);

  const handleGetDirections = () => {
    if (recommendation.googleMapsUrl) {
      window.open(recommendation.googleMapsUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-lg border border-red-500/20 animate-fade-in">
        <div className="flex items-center space-x-2 mb-2">
            <span className="text-xl" role="img" aria-label="sparkle">✨</span>
            <h3 className="font-display font-bold text-xl text-gray-800 dark:text-white">{recommendation.title}</h3>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{recommendation.reasoning}</p>
        
        {recommendation.googleMapsUrl && (
            <button
                onClick={handleGetDirections}
                className="block w-full text-center text-white font-bold py-3 px-4 rounded-full bg-red-500 hover:bg-red-600 shadow-md transition-colors"
            >
                {recommendation.actionText}
            </button>
        )}

        {(mapChunks.length > 0 || webChunks.length > 0) && (
             <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
              {mapChunks.length > 0 && (
                <div className='mb-3'>
                    <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-200 mb-2">Information from Google Maps</h4>
                    <ul className="list-disc list-inside text-sm space-y-1">
                        {mapChunks.map((chunk, index) => (
                            <li key={`map-${index}`}>
                                <a href={chunk.maps.uri} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                    {chunk.maps.title || 'View on Google Maps'}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
              )}
               {webChunks.length > 0 && (
                <div>
                    <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-200 mb-2">Information from Google Search</h4>
                    <ul className="list-disc list-inside text-sm space-y-1">
                        {webChunks.map((chunk, index) => (
                            <li key={`web-${index}`}>
                                <a href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                    {chunk.web.title || 'View on Google'}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
              )}
          </div>
        )}
    </div>
  );
};

// Simple fade-in animation
const styles = `
@keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
}
`;
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);


export default RecommendationCard;