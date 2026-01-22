
import React, { useState, useEffect } from 'react';
import { RouteOption } from '../types';

interface NavigationScreenProps {
  route: RouteOption;
  onExit: () => void;
}

const NavigationScreen: React.FC<NavigationScreenProps> = ({ route, onExit }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 100 / (route.time * 60); // Assuming time is in minutes
      });
    }, 1000);

    const stepInterval = setInterval(() => {
        setCurrentStepIndex(prev => (prev < route.steps.length - 1 ? prev + 1 : prev));
    }, (route.time * 60 * 1000) / route.steps.length);


    return () => {
        clearInterval(progressInterval);
        clearInterval(stepInterval);
    };
  }, [route.time, route.steps.length]);

  const currentStep = route.steps[currentStepIndex];
  const nextStep = route.steps[currentStepIndex + 1];

  return (
    <div className="h-full flex flex-col bg-gray-900 text-white">
      {/* Top Navigation Instruction */}
      <div className="p-6 bg-gray-800 rounded-b-3xl shadow-lg">
        <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
                <svg className="w-16 h-16 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19l-7-7 7-7m8 14l7-7-7-7"></path></svg>
            </div>
            <div>
                <p className="text-3xl font-bold">{currentStep.distance}</p>
                <p className="text-xl text-gray-300">{currentStep.instruction}</p>
            </div>
        </div>
        {nextStep && <p className="mt-4 text-sm text-gray-400">Next: {nextStep.instruction}</p>}
      </div>

      {/* Main content - can be a simplified map view later */}
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-500">Navigation View</p>
      </div>

      {/* Bottom Information Panel */}
      <div className="p-4 bg-gray-800/80 backdrop-blur-md rounded-t-3xl shadow-lg">
        {/* Progress Bar */}
        <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
          <div className="bg-red-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="flex justify-between items-center">
            <div>
                <p className="text-sm text-gray-400">Estimated Arrival</p>
                <p className="text-lg font-semibold">in {Math.round(route.time * (1 - progress/100))} min</p>
            </div>
            <button onClick={onExit} className="bg-red-600 text-white font-bold py-3 px-6 rounded-full hover:bg-red-700 transition-colors">
                End
            </button>
        </div>
      </div>
    </div>
  );
};

export default NavigationScreen;
