import React, { useState } from 'react';
import { Building, RouteOption, Bus, MapUIState } from '../types';
import BottomSheet from './BottomSheet';
import RoutePlanningScreen from './RoutePlanningScreen';
import BusTrackingScreen from './BusTrackingScreen';


interface MapScreenProps {
  uiState: MapUIState;
  routes: RouteOption[];
  busLines: Bus[];
  buildings: Building[];
  onStartNavigation: (route: RouteOption) => void;
  setUiState: (state: MapUIState) => void;
}

const BuildingInfoPopup: React.FC<{ building: Building; onClose: () => void }> = ({ building, onClose }) => (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-lg p-4 z-50 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-start">
            <h3 className="font-display text-lg font-bold text-gray-800 dark:text-white">{building.name}</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-white" aria-label="Close building info">&times;</button>
        </div>
        <div className="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-2">
            <p><strong>Departments:</strong> {building.departments.join(', ')}</p>
            <p><strong>Facilities:</strong> {building.facilities.join(', ')}</p>
            <p><strong>Hours:</strong> {building.hours}</p>
        </div>
    </div>
);

const BusInfoPopup: React.FC<{ bus: Bus; onClose: () => void; onTrack: (busId: string) => void }> = ({ bus, onClose, onTrack }) => {
  const popupStyle: React.CSSProperties = {
    top: bus.position.top,
    left: bus.position.left,
    transform: 'translate(-50%, -125%)', // Position above the marker
    minWidth: '220px',
  };

  return (
    <div className="absolute p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-xl shadow-lg z-30 border border-gray-200 dark:border-gray-700 text-left" style={popupStyle}>
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-bold font-display text-gray-800 dark:text-white">{bus.lineNumber}</h4>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-white -mr-2 -mt-2 p-1 rounded-full" aria-label="Close bus info">&times;</button>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">Next Stop: <span className="font-semibold">{bus.nextStop}</span></p>
      <button onClick={() => onTrack(bus.id)} className="w-full bg-red-500 text-white text-sm font-semibold py-2 px-3 rounded-lg hover:bg-red-600 transition-colors">
        Track this Bus
      </button>
    </div>
  );
};

const MAP_LAYERS = {
    satellite: 'https://picsum.photos/seed/campusmap/1200/1800',
    schematic: 'https://picsum.photos/seed/schematicmap/1200/1800',
};

const MapScreen: React.FC<MapScreenProps> = ({ uiState, routes, busLines, buildings, onStartNavigation, setUiState }) => {
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [userPosition, setUserPosition] = useState({ top: '50%', left: '50%' });
  const [trackedBusId, setTrackedBusId] = useState<string | null>(null);
  const [mapLayer, setMapLayer] = useState<'satellite' | 'schematic'>('satellite');

  const handleCenterLocation = () => {
      if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition((position) => {
              // This is a mock conversion. In a real app, you'd map lat/lon to map coordinates.
              const newTop = 50 + (Math.random() - 0.5) * 20;
              const newLeft = 50 + (Math.random() - 0.5) * 20;
              setUserPosition({ top: `${newTop}%`, left: `${newLeft}%` });
          }, () => {
              alert("Unable to retrieve your location. Please enable location services.");
          });
      } else {
          alert("Geolocation is not supported by this browser.");
      }
  };

  const handleToggleLayer = () => {
      setMapLayer(prev => prev === 'satellite' ? 'schematic' : 'satellite');
  };
  
  const handleBusClick = (bus: Bus) => {
      setSelectedBuilding(null);
      setSelectedBus(bus);
  };

  const handleTrackBusFromPanel = (busId: string) => {
    setTrackedBusId(busId);
    onCloseBottomSheet(); // close sheet to see the map with the tracked bus
  };

  const handleStartTrackingFromPopup = (busId: string) => {
    setTrackedBusId(busId);
    setUiState('buses');
    setSelectedBus(null);
  };

  const isBottomSheetOpen = uiState === 'routing' || uiState === 'buses';
  const onCloseBottomSheet = () => {
      setUiState('idle');
      setSelectedBus(null);
  };

  const getBottomSheetContent = () => {
    switch (uiState) {
        case 'routing':
            return {
                title: 'Plan Your Route',
                content: <RoutePlanningScreen routes={routes} onStartNavigation={onStartNavigation} />
            };
        case 'buses':
            return {
                title: 'Bus Tracking',
                content: <BusTrackingScreen busLines={busLines} trackedBusId={trackedBusId} onTrackBus={handleTrackBusFromPanel} />
            };
        default:
            return { title: '', content: null };
    }
  };
  
  const { title, content } = getBottomSheetContent();

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Map Canvas */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-500"
        style={{ backgroundImage: `url(${MAP_LAYERS[mapLayer]})` }}
      >
        {/* User Location Marker */}
        <div className="absolute transition-all duration-1000 ease-in-out" style={{ top: userPosition.top, left: userPosition.left, transform: 'translate(-50%, -50%)' }}>
          <div className="relative flex justify-center items-center" aria-label="Your current location">
            <div className="absolute w-6 h-6 bg-blue-500 rounded-full animate-pulse opacity-50"></div>
            <div className="relative w-4 h-4 bg-blue-500 rounded-full border-2 border-white dark:border-gray-900"></div>
          </div>
        </div>

        {/* Bus Markers */}
        {busLines.map(bus => (
          <button key={bus.id} onClick={() => handleBusClick(bus)} className="absolute transition-all duration-1000 ease-in-out" style={{ top: bus.position.top, left: bus.position.left, transform: 'translate(-50%, -50%)' }}>
            <div className={`relative w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${bus.status === 'On-Time' ? 'bg-status-green' : 'bg-status-yellow'} border-2 border-white dark:border-gray-800`} aria-label={`Bus ${bus.id.replace('B', '').replace(/^0+/, '')}`}>
                {trackedBusId === bus.id && (
                    <div className="absolute -inset-1 rounded-full border-2 border-red-500 animate-ping opacity-75"></div>
                )}
                <span className="text-white font-bold text-xs relative">{bus.id.replace('B', '').replace(/^0+/, '')}</span>
            </div>
          </button>
        ))}

        {/* Building Markers */}
        {buildings.map(building => (
             <button key={building.id} className="absolute" style={{ top: building.position.top, left: building.position.left, transform: 'translate(-50%, -50%)' }} onClick={() => { setSelectedBuilding(building); setSelectedBus(null); }} aria-label={`View details for ${building.name}`}>
                <div className="w-3 h-3 bg-red-600 rounded-full border-2 border-white dark:border-gray-800 shadow-md"></div>
            </button>
        ))}

      </div>

      {/* Popups */}
      {selectedBuilding && <BuildingInfoPopup building={selectedBuilding} onClose={() => setSelectedBuilding(null)} />}
      {selectedBus && <BusInfoPopup bus={selectedBus} onClose={() => setSelectedBus(null)} onTrack={handleStartTrackingFromPopup} />}


      {/* Floating Search Bar */}
      <div className="absolute top-4 left-4 right-4 z-20">
        <div className="relative">
          <input
            type="text"
            placeholder="Search buildings, bus stops..."
            className="w-full h-12 px-4 pl-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-full shadow-lg border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-red-500 focus:outline-none"
            onFocus={() => { setUiState('routing'); setSelectedBus(null); }}
          />
          <div className="absolute top-0 left-0 flex items-center justify-center h-full w-12 text-gray-400" aria-hidden="true">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
        </div>
      </div>
      
      {/* Floating Action Buttons */}
      <div className="absolute bottom-20 right-4 z-20 space-y-3">
         <button onClick={handleCenterLocation} className="w-12 h-12 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700" aria-label="Center map on your location">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
        </button>
         <button onClick={handleToggleLayer} className="w-12 h-12 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700" aria-label="Toggle map layers">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
        </button>
      </div>

       <BottomSheet
            isOpen={isBottomSheetOpen}
            onClose={onCloseBottomSheet}
            title={title}
        >
            {content}
        </BottomSheet>
    </div>
  );
};

export default MapScreen;