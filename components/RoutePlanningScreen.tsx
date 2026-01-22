import React, { useState } from 'react';
import { RouteOption } from '../types';
import { getAiRouteSuggestion } from '../services/geminiService';

const ComparisonPanel: React.FC<{ routes: RouteOption[] }> = ({ routes }) => {
    if (routes.length < 2) return null;

    // Sort routes by ID to maintain a consistent order in the table
    const sortedRoutes = [...routes].sort((a, b) => a.id - b.id);

    const bestTime = Math.min(...sortedRoutes.map(r => r.time));
    const bestDistance = Math.min(...sortedRoutes.map(r => r.distance));
    const bestSafety = Math.max(...sortedRoutes.map(r => r.safetyScore));

    const metrics = [
        { label: 'Time', unit: 'min', getValue: (r: RouteOption) => r.time, bestValue: bestTime },
        { label: 'Distance', unit: 'km', getValue: (r: RouteOption) => r.distance, bestValue: bestDistance },
        { label: 'Safety Score', unit: '%', getValue: (r: RouteOption) => r.safetyScore, bestValue: bestSafety },
    ];

    return (
        <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl">
            <h3 className="font-bold text-lg text-center text-gray-800 dark:text-white mb-3">Route Comparison</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead>
                        <tr className="border-b border-gray-300 dark:border-gray-600">
                            <th className="py-2 pr-2 font-semibold text-gray-700 dark:text-gray-200">Metric</th>
                            {sortedRoutes.map(route => (
                                <th key={route.id} className="py-2 px-2 text-center font-semibold text-gray-700 dark:text-gray-200">
                                    {route.type}
                                    <span className="block text-xs font-normal text-gray-500">ID: {route.id}</span>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {metrics.map(metric => (
                            <tr key={metric.label} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                                <td className="py-3 pr-2 font-semibold text-gray-600 dark:text-gray-300">{metric.label}</td>
                                {sortedRoutes.map(route => {
                                    const value = metric.getValue(route);
                                    const isBest = Math.abs(value - metric.bestValue) < 0.01;
                                    const difference = value - metric.bestValue;

                                    const isWorse = (metric.label === 'Safety Score' && difference < -0.01) || (metric.label !== 'Safety Score' && difference > 0.01);
                                    
                                    const displayValue = value.toFixed(metric.label === 'Distance' ? 1 : 0);
                                    const displayDifference = difference.toFixed(metric.label === 'Distance' ? 1 : 0);

                                    return (
                                        <td key={route.id} className={`py-3 px-2 text-center align-top ${isBest ? 'bg-green-100 dark:bg-green-900/50' : ''}`}>
                                            <div>
                                                <span className={`font-bold ${isBest ? 'text-green-600 dark:text-green-400' : 'text-gray-800 dark:text-white'}`}>
                                                    {displayValue}{' '}{metric.unit}
                                                    {isBest && ' ✨'}
                                                </span>
                                            </div>
                                            {isWorse && (
                                                <div className="text-xs text-red-500 dark:text-red-400 mt-1">
                                                    ({difference > 0 ? '+' : ''}{displayDifference}{' '}{metric.unit})
                                                </div>
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


interface RoutePlanningScreenProps {
  routes: RouteOption[];
  onStartNavigation: (route: RouteOption) => void;
}

const RouteCard: React.FC<{ route: RouteOption; onSelect: () => void; isSelected: boolean }> = ({ route, onSelect, isSelected }) => {
    const borderColor = isSelected ? 'border-red-500 ring-2 ring-red-500/50' : 'border-gray-200 dark:border-gray-700';
    return (
        <div onClick={onSelect} className={`relative p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md border-2 ${borderColor} cursor-pointer transition-all duration-200`}>
             {isSelected && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white shadow">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
            )}
            <div className="flex justify-between items-start">
                <div>
                    <div className="flex items-center space-x-2">
                        <span className="font-bold text-lg text-gray-800 dark:text-white">{route.time} min</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">({route.distance} km)</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{route.type}</p>
                </div>
                {route.isAiRecommended && (
                    <div className="flex items-center space-x-1 text-sm bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 px-2 py-1 rounded-full mr-8">
                         <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        <span>{route.reason}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

const RoutePlanningScreen: React.FC<RoutePlanningScreenProps> = ({ routes, onStartNavigation }) => {
    const [allRoutes, setAllRoutes] = useState<RouteOption[]>(routes);
    const [selectedRouteIds, setSelectedRouteIds] = useState<number[]>(() => {
        const recommended = routes.find(r => r.isAiRecommended);
        return recommended ? [recommended.id] : (routes.length > 0 ? [routes[0].id] : []);
    });
    const [origin, setOrigin] = useState('Your Location');
    const [destination, setDestination] = useState('');
    const [isLoadingAi, setIsLoadingAi] = useState(false);
    const [groundingSources, setGroundingSources] = useState<any[]>([]);

    const selectedRoutes = allRoutes.filter(r => selectedRouteIds.includes(r.id));
    
    const handleGetAIRoute = async () => {
        if (!destination) {
            alert('Please enter a destination.');
            return;
        }
        setIsLoadingAi(true);
        setGroundingSources([]);

        const getUserLocation = (): Promise<{latitude: number, longitude: number} | null> => {
            return new Promise((resolve) => {
                if (origin === 'Your Location' && navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                        (position) => {
                            resolve({
                                latitude: position.coords.latitude,
                                longitude: position.coords.longitude
                            });
                        },
                        () => {
                            alert("Could not get your location. Please check your browser permissions.");
                            resolve(null);
                        },
                        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
                    );
                } else {
                    resolve(null);
                }
            });
        };

        const userLocation = await getUserLocation();
        const result = await getAiRouteSuggestion(origin, destination, userLocation);

        if (result && result.route) {
            const aiRoute = result.route;
            if (!allRoutes.some(r => r.id === aiRoute.id)) {
                setAllRoutes(prevRoutes => [aiRoute, ...prevRoutes]);
            }
            setSelectedRouteIds([aiRoute.id]); // Auto-select the new AI route
            setGroundingSources(result.groundingChunks || []);
        } else {
            alert('Could not get an AI route suggestion at this time.');
        }
        setIsLoadingAi(false);
    };

    const handleSelectRoute = (routeId: number) => {
        setSelectedRouteIds(prev => {
            if (prev.includes(routeId)) {
                return prev.filter(id => id !== routeId); // Deselect if already selected
            }
            return [...prev, routeId]; // Select
        });
    };

    const singleSelectedRoute = selectedRoutes.length === 1 ? selectedRoutes[0] : null;

  return (
    <div className="p-4 space-y-4">
      {/* Origin/Destination Inputs */}
      <div className="space-y-3">
        <input type="text" placeholder="Current Location" value={origin} onChange={e => setOrigin(e.target.value)} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-red-500 focus:border-red-500" />
        <input type="text" placeholder="Enter destination" value={destination} onChange={e => setDestination(e.target.value)} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-red-500 focus:border-red-500" />
      </div>
      
      {/* AI Suggestion Button */}
      <div>
          <button
              onClick={handleGetAIRoute}
              disabled={isLoadingAi}
              className="w-full flex justify-center items-center text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
              {isLoadingAi ? (
                  <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Getting AI Suggestion...</span>
                  </>
              ) : (
                  'Get AI Route Suggestion ✨'
              )}
          </button>
      </div>

      {/* Route Options */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg text-gray-700 dark:text-gray-200">Suggested Routes</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Tap one or more routes to compare.</p>
        {allRoutes.map(route => (
            <RouteCard key={route.id} route={route} onSelect={() => handleSelectRoute(route.id)} isSelected={selectedRouteIds.includes(route.id)} />
        ))}
      </div>

      {/* Grounding Sources */}
      {groundingSources.length > 0 && (
          <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl">
              <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Information from Google Maps</h3>
              <ul className="list-disc list-inside text-sm space-y-1">
                  {groundingSources.map((chunk, index) => (
                      chunk.maps && chunk.maps.uri && (
                          <li key={index}>
                              <a href={chunk.maps.uri} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                  {chunk.maps.title || 'View on Google Maps'}
                              </a>
                          </li>
                      )
                  ))}
              </ul>
          </div>
      )}

      {/* Comparison Panel */}
      {selectedRoutes.length > 1 && <ComparisonPanel routes={selectedRoutes} />}

      {/* Start Navigation Button */}
      <div className="pt-2">
            <button
                onClick={() => singleSelectedRoute && onStartNavigation(singleSelectedRoute)}
                disabled={!singleSelectedRoute}
                className="w-full text-white font-bold py-4 px-4 rounded-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg transform hover:scale-105 transition-transform duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
                {singleSelectedRoute ? 'Start Navigation' : 'Select one route to start'}
            </button>
      </div>
    </div>
  );
};

export default RoutePlanningScreen;