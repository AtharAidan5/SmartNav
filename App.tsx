import React, { useState, useEffect } from 'react';
import { Screen, MapUIState, RouteOption, Bus, Theme, Building } from './types';
import { getBusLines, getMockRoutes, getBuildings } from './services/api';

import MapScreen from './components/MapScreen';
import ProfileScreen from './components/ProfileScreen';
import NavigationScreen from './components/NavigationScreen';
import BottomNavBar from './components/BottomNavBar';

const App: React.FC = () => {
  // App state
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
  const [mapUiState, setMapUiState] = useState<MapUIState>('idle');
  const [activeRoute, setActiveRoute] = useState<RouteOption | null>(null);
  const [theme, setTheme] = useState<Theme>(Theme.Light);
  
  // "Backend" data
  const [busLines, setBusLines] = useState<Bus[]>([]);
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Apply theme to HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === Theme.Light ? 'dark' : 'light');
    root.classList.add(theme);
  }, [theme]);

  // Fetch initial data from our "backend"
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [buses, initialRoutes, fetchedBuildings] = await Promise.all([
          getBusLines(),
          getMockRoutes(),
          getBuildings(),
        ]);
        setBusLines(buses);
        setRoutes(initialRoutes);
        setBuildings(fetchedBuildings);
      } catch (error) {
        console.error("Failed to fetch initial data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleNavChange = (screen: Screen) => {
    if (screen === Screen.Home) {
      setActiveScreen(Screen.Home);
      setMapUiState('idle');
    } else if (screen === Screen.Routes) {
      setActiveScreen(Screen.Home);
      setMapUiState('routing');
    } else if (screen === Screen.BusSchedule) {
      setActiveScreen(Screen.Home);
      setMapUiState('buses');
    } else {
      setActiveScreen(screen);
      setMapUiState('idle');
    }
  };

  const handleStartNavigation = (route: RouteOption) => {
    setActiveRoute(route);
  };
  
  const handleExitNavigation = () => {
    setActiveRoute(null);
    setMapUiState('idle');
    setActiveScreen(Screen.Home);
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex-1 flex flex-col justify-center items-center">
          <div className="w-12 h-12 border-4 border-red-200 border-t-red-500 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-500 dark:text-gray-400">Loading Campus Data...</p>
        </div>
      );
    }

    if (activeRoute) {
      return <NavigationScreen route={activeRoute} onExit={handleExitNavigation} />;
    }

    switch (activeScreen) {
      case Screen.Profile:
        return <ProfileScreen theme={theme} onThemeChange={handleThemeChange} />;
      case Screen.Home:
      default:
        return (
          <MapScreen
            uiState={mapUiState}
            routes={routes}
            busLines={busLines}
            buildings={buildings}
            onStartNavigation={handleStartNavigation}
            setUiState={setMapUiState}
          />
        );
    }
  };

  return (
    <div className="w-full min-h-screen h-screen overflow-hidden font-sans bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
       <main className="flex-1 overflow-hidden relative">
        {renderContent()}
      </main>
      {!activeRoute && (
        <BottomNavBar
          activeScreen={activeScreen}
          mapUiState={mapUiState}
          onNavChange={handleNavChange}
        />
      )}
    </div>
  );
};

export default App;