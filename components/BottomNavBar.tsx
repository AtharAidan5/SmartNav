
import React from 'react';
import { Screen, MapUIState } from '../types';
import MapIcon from './icons/MapIcon';
import RouteIcon from './icons/RouteIcon';
import BusIcon from './icons/BusIcon';
import UserIcon from './icons/UserIcon';


interface BottomNavBarProps {
  activeScreen: Screen;
  mapUiState: MapUIState;
  onNavChange: (screen: Screen) => void;
}

const NavItem: React.FC<{
  active: boolean;
  onClick: () => void;
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
}> = ({ active, onClick, Icon, label }) => {
  const activeClass = 'text-red-500 dark:text-red-400';
  const inactiveClass = 'text-gray-500 dark:text-gray-400';

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center w-full pt-2 pb-1 focus:outline-none"
      aria-current={active ? 'page' : undefined}
    >
      <Icon className={`w-6 h-6 mb-1 transition-colors duration-200 ${active ? activeClass : inactiveClass}`} />
      <span className={`text-xs font-medium transition-colors duration-200 ${active ? activeClass : inactiveClass}`}>{label}</span>
    </button>
  );
};

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeScreen, mapUiState, onNavChange }) => {
  const isMapActive = activeScreen === Screen.Home && mapUiState === 'idle';
  const isRoutesActive = activeScreen === Screen.Home && mapUiState === 'routing';
  const isBusesActive = activeScreen === Screen.Home && mapUiState === 'buses';
  const isProfileActive = activeScreen === Screen.Profile;

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-16 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 shadow-t-lg z-30">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        <NavItem active={isMapActive} onClick={() => onNavChange(Screen.Home)} Icon={MapIcon} label="Map" />
        <NavItem active={isRoutesActive} onClick={() => onNavChange(Screen.Routes)} Icon={RouteIcon} label="Routes" />
        <NavItem active={isBusesActive} onClick={() => onNavChange(Screen.BusSchedule)} Icon={BusIcon} label="Buses" />
        <NavItem active={isProfileActive} onClick={() => onNavChange(Screen.Profile)} Icon={UserIcon} label="Profile" />
      </div>
    </footer>
  );
};

export default BottomNavBar;
