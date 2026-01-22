export type LocationType = 'faculty' | 'college' | 'restaurant' | 'library' | 'bus_stop';

export interface Location {
  id: string;
  name: string;
  type: LocationType;
  zone: string; // To link locations to transport rules
  coordinates: {
    latitude: number;
    longitude: number;
  };
  rating?: number; // for restaurants
  tags?: string[]; // e.g., "quiet", "cheap", "spicy"
}

export interface TransportRule {
  origin_zone: string;
  destination_zone: string;
  recommended_bus: string;
  estimated_time: string;
}

export interface Recommendation {
    title: string;
    reasoning: string;
    actionText: string;
    googleMapsUrl: string | null;
    groundingChunks?: any[];
}

// FIX: Add missing type definitions
export enum Screen {
  Home = 'Home',
  Routes = 'Routes',
  BusSchedule = 'BusSchedule',
  Profile = 'Profile',
}

export type MapUIState = 'idle' | 'routing' | 'buses';

export interface Building {
  id: string;
  name: string;
  departments: string[];
  facilities: string[];
  hours: string;
  position: { top: string; left: string };
}

export interface RouteStep {
  instruction: string;
  distance: string;
}

export interface RouteOption {
  id: number;
  type: 'Walking' | 'Bus' | 'Combined';
  time: number; // in minutes
  distance: number; // in km
  safetyScore: number; // percentage
  isAiRecommended: boolean;
  reason?: string;
  steps: RouteStep[];
}

export enum BusStatus {
  OnTime = 'On-Time',
  Delayed = 'Delayed',
  Early = 'Early',
}

export interface RouteStopInfo {
    name: string;
    eta: number | null; // in minutes from now, null if already passed
}

export interface Bus {
  id: string;
  lineNumber: string;
  nextStop: string;
  eta: number; // in minutes
  confidence: number; // AI prediction confidence
  status: BusStatus;
  stops: RouteStopInfo[];
  position: { top: string; left: string };
}

export enum Theme {
  Light = 'light',
  Dark = 'dark',
}