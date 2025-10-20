/**
 * Utility functions for generating Google Maps embed URLs for Bayville, New Jersey area locations
 */

export interface BayvilleCoordinates {
  lat: number;
  lng: number;
}

// Primary Bayville, NJ coordinates
export const BAYVILLE_CENTER: BayvilleCoordinates = {
  lat: 39.9106,
  lng: -74.1569
};

export function generateBayvilleGoogleMapsEmbed(
  locationName: string, 
  coordinates: BayvilleCoordinates = BAYVILLE_CENTER,
  locationType?: string
): string {
  // Clean up the location name for the search query
  const cleanLocationName = locationName.trim();
  
  // Create the full location string with proper formatting for Google Maps
  const fullLocation = locationType 
    ? `${cleanLocationName} ${locationType}, Springfield, NJ 07081`
    : `${cleanLocationName}, Springfield, NJ 07081`;
  
  // Encode the location for the URL
  const encodedLocation = encodeURIComponent(fullLocation);
  
  // Return the Google Maps embed URL centered on Bayville, New Jersey
  return `https://maps.google.com/maps?width=100%&height=400&hl=en&q=${encodedLocation}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export function generateCoordinateBasedEmbed(
  locationName: string,
  coordinates: BayvilleCoordinates = BAYVILLE_CENTER,
  zoomLevel: number = 13
): string {
  // Generate a map embed using exact Bayville coordinates for precise location
  const { lat, lng } = coordinates;
  const encodedName = encodeURIComponent(`${locationName}, Springfield, NJ 07081`);
  
  // Use coordinate-based embedding for maximum accuracy in Bayville area
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12192!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f${zoomLevel}.1!3m3!1m2!1s0x0%3A0x0!2z${encodedName}!5e0!3m2!1sen!2sus!4v${Date.now()}!5m2!1sen!2sus`;
}

export function generateSimpleBayvilleMapsEmbed(
  locationName: string,
  coordinates: BayvilleCoordinates = BAYVILLE_CENTER
): string {
  // Most reliable method - simple place search for Bayville area locations
  const searchQuery = `${locationName.trim()}, Springfield, NJ 07081`;
  const encodedQuery = encodeURIComponent(searchQuery);
  
  // Using Google Maps place search - most reliable method for Bayville area locations
  return `https://maps.google.com/maps?width=100%25&height=400&hl=en&q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

// Generate Bayville area business location embed
export function generateBayvilleBusinessEmbed(): string {
  const businessQuery = "Bayville Golf Carts, Springfield, NJ 07081";
  const encodedQuery = encodeURIComponent(businessQuery);
  
  return `https://maps.google.com/maps?width=100%25&height=400&hl=en&q=${encodedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}