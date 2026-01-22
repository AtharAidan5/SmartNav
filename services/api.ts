import { locations, transport_rules, mockBuildings, mockBusLines } from '../data';
import { Location, TransportRule, Building, Bus, RouteOption } from '../types';

const API_DELAY = 400; // ms

// This function simulates a backend API call
const simulateApiCall = <T>(data: T): Promise<T> => {
  return new Promise(resolve => {
    setTimeout(() => {
      // Deep copy to prevent mutations affecting the "database"
      resolve(JSON.parse(JSON.stringify(data)));
    }, API_DELAY);
  });
};

export const getLocations = (): Promise<Location[]> => {
  return simulateApiCall(locations);
};

export const getTransportRules = (): Promise<TransportRule[]> => {
    return simulateApiCall(transport_rules);
};

export const getBuildings = (): Promise<Building[]> => {
    return simulateApiCall(mockBuildings);
};

export const getBusLines = (): Promise<Bus[]> => {
    return simulateApiCall(mockBusLines);
};

// Mock initial routes for the route planning screen
export const getMockRoutes = (): Promise<RouteOption[]> => {
    const mockRoutes: RouteOption[] = [
        {
            id: 1,
            type: 'Walking',
            time: 18,
            distance: 1.2,
            safetyScore: 85,
            isAiRecommended: false,
            steps: [
                { instruction: 'Head north from your location', distance: '200m' },
                { instruction: 'Turn left at the junction', distance: '500m' },
                { instruction: 'Your destination will be on the right', distance: '500m' },
            ],
        },
        {
            id: 2,
            type: 'Bus',
            time: 10,
            distance: 1.5,
            safetyScore: 95,
            isAiRecommended: false,
            steps: [
                { instruction: 'Walk to Main Bus Stop', distance: '100m' },
                { instruction: 'Take Bus Loop A', distance: '1.2km' },
                { instruction: 'Alight at FSKTM stop', distance: '200m' },
            ],
        }
    ];
    return simulateApiCall(mockRoutes);
};