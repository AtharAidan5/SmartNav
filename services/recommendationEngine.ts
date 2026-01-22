import { locations, transport_rules } from '../data';
import { Location, Recommendation } from '../types';

export class RecommendationEngine {

  private findLocationById(id: string): Location | undefined {
    return locations.find(loc => loc.id === id);
  }

  private createGoogleMapsUrl(origin: Location, destination: Location): string {
    const originCoords = `${origin.coordinates.latitude},${origin.coordinates.longitude}`;
    const destCoords = `${destination.coordinates.latitude},${destination.coordinates.longitude}`;
    return `https://www.google.com/maps/dir/?api=1&origin=${originCoords}&destination=${destCoords}&travelmode=transit`;
  }

  public suggestRoute(originId: string, destinationId: string): Recommendation {
    const origin = this.findLocationById(originId);
    const destination = this.findLocationById(destinationId);

    if (!origin || !destination) {
      return {
        title: "Error",
        reasoning: "Could not find one of the selected locations.",
        actionText: "Try again",
        googleMapsUrl: null,
      };
    }

    // Rule-based logic for transport
    const rule = transport_rules.find(r =>
      r.origin_zone === origin.zone && r.destination_zone === destination.zone
    );

    if (rule) {
      return {
        title: `Best Option: ${rule.recommended_bus}`,
        reasoning: `This is the most direct route. The bus is estimated to take ${rule.estimated_time}.`,
        actionText: "Open Route in Google Maps",
        googleMapsUrl: this.createGoogleMapsUrl(origin, destination),
      };
    }

    // Default to walking
    return {
      title: "Recommendation: Walk",
      reasoning: "No direct bus route was found in the knowledge base. Walking is the suggested alternative.",
      actionText: "Get Walking Directions",
      googleMapsUrl: this.createGoogleMapsUrl(origin, destination).replace('transit', 'walking'),
    };
  }

  public recommendPlace(category: 'food' | 'study', originId: string): Recommendation {
    let recommendedPlaces: Location[] = [];

    if (category === 'food') {
      recommendedPlaces = locations
        .filter(loc => loc.type === 'restaurant' && loc.rating)
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    } else if (category === 'study') {
      recommendedPlaces = locations
        .filter(loc => loc.tags?.includes('study-spot'))
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }
    
    if (recommendedPlaces.length === 0) {
        return {
            title: "No spots found",
            reasoning: `Could not find any locations for the category: ${category}.`,
            actionText: "OK",
            googleMapsUrl: null,
        }
    }

    const topPlace = recommendedPlaces[0];
    const userLocation = this.findLocationById(originId);

    if (!userLocation) {
        return {
            title: "Error",
            reasoning: "Could not determine your starting location.",
            actionText: "OK",
            googleMapsUrl: null,
        }
    }

    return {
        title: `Try: ${topPlace.name}`,
        reasoning: `This spot is highly rated by students and is known for being ${topPlace.tags?.join(', ')}.`,
        actionText: "Get Directions",
        googleMapsUrl: this.createGoogleMapsUrl(userLocation, topPlace),
    };
  }
}