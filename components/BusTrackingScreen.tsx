import React, { useState, useEffect } from 'react';
import { Bus, BusStatus } from '../types';

const StopStatusIcon: React.FC<{ status: 'passed' | 'next' | 'upcoming' }> = ({ status }) => {
    switch (status) {
        case 'passed':
            return (
                <div className="w-5 h-5 bg-status-green rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
            );
        case 'next':
            return (
                <div className="relative flex justify-center items-center w-5 h-5">
                    <div className="absolute w-5 h-5 bg-red-500 rounded-full animate-pulse opacity-75"></div>
                    <div className="relative w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                </div>
            );
        case 'upcoming':
        default:
            return <div className="w-5 h-5 bg-gray-300 dark:bg-gray-600 rounded-full border-4 border-white dark:border-gray-800"></div>;
    }
};


const BusCard: React.FC<{ bus: Bus; isExpanded: boolean; onToggle: () => void; onTrackBus: (busId: string) => void; }> = ({ bus, isExpanded, onToggle, onTrackBus }) => {
    const statusColor = {
        [BusStatus.OnTime]: 'text-status-green',
        [BusStatus.Delayed]: 'text-status-yellow',
        [BusStatus.Early]: 'text-blue-500',
    };

    const nextStopIndex = bus.stops.findIndex(stop => stop.name === bus.nextStop);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden transition-all duration-300">
            <div className="p-4 cursor-pointer" onClick={onToggle}>
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="font-bold text-lg text-gray-800 dark:text-white">{bus.lineNumber}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Next Stop: {bus.nextStop}</p>
                    </div>
                    <div className="text-right">
                         <p className={`font-semibold text-lg ${statusColor[bus.status]}`}>{bus.eta} min</p>
                         <div className="flex items-center justify-end space-x-1 text-xs text-gray-400">
                             <span>AI prediction</span>
                             <svg className="w-3 h-3 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                             <span>({bus.confidence}%)</span>
                         </div>
                    </div>
                </div>
            </div>
            {isExpanded && (
                <div className="px-4 pb-4 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="font-semibold mt-3 mb-3 text-gray-700 dark:text-gray-200">Route Stops</h4>
                    <div className="space-y-1">
                        {bus.stops.map((stop, index) => {
                            let status: 'passed' | 'next' | 'upcoming' = 'upcoming';
                            if (nextStopIndex === -1 && index === bus.stops.length - 1) {
                                // If bus is at last stop
                            } else if (stop.eta === null || (nextStopIndex !== -1 && index < nextStopIndex)) {
                                status = 'passed';
                            } else if (stop.name === bus.nextStop) {
                                status = 'next';
                            }
                            
                            const isLastStop = index === bus.stops.length - 1;

                            return (
                                <div key={index} className="flex items-center space-x-4 relative">
                                    <div className="z-10">
                                       <StopStatusIcon status={status} />
                                    </div>
                                    {!isLastStop && (
                                        <div className="absolute left-[9px] top-5 h-full w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                                    )}
                                    <div className="flex-1 flex justify-between items-center">
                                         <span className={`text-sm ${status === 'next' ? 'font-bold text-gray-800 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                                            {stop.name}
                                        </span>
                                        {stop.eta !== null && (
                                             <span className={`text-sm font-semibold ${status === 'next' ? 'text-red-500 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`}>
                                                ~{stop.eta} min
                                            </span>
                                        )}
                                         {status === 'passed' && (
                                            <span className="text-sm text-gray-400 dark:text-gray-500 italic">Passed</span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <button onClick={() => onTrackBus(bus.id)} className="w-full mt-4 bg-red-500 text-white font-semibold py-2 rounded-lg hover:bg-red-600 transition-colors">
                        Track This Bus on Map
                    </button>
                </div>
            )}
        </div>
    );
}

// FIX: Define props interface for BusTrackingScreen.
interface BusTrackingScreenProps {
  busLines: Bus[];
  onTrackBus: (busId: string) => void;
  trackedBusId: string | null;
}

const BusTrackingScreen: React.FC<BusTrackingScreenProps> = ({ busLines, onTrackBus, trackedBusId }) => {
  const [expandedBusId, setExpandedBusId] = useState<string | null>(trackedBusId);

  useEffect(() => {
    if (trackedBusId) {
        setExpandedBusId(trackedBusId);
    }
  }, [trackedBusId]);

  const handleToggle = (busId: string) => {
    setExpandedBusId(expandedBusId === busId ? null : busId);
  };

  return (
    <div className="p-4 space-y-4">
       {busLines.map(bus => (
        <BusCard
            key={bus.id}
            bus={bus}
            isExpanded={expandedBusId === bus.id}
            onToggle={() => handleToggle(bus.id)}
            onTrackBus={onTrackBus}
        />
      ))}
    </div>
  );
};

export default BusTrackingScreen;