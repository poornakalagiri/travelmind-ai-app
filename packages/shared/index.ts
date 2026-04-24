export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  description: string;
  budgetTiers: string[];
  seasons: string[];
  tags: string[];
  imageUrl: string;
}

export interface Attraction {
  id: string;
  destinationId: string;
  name: string;
  category: string;
  lat: number;
  lng: number;
  openingHours: string;
  priceRange: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
}

export interface DaySlot {
  time: string;
  activity: string;
  location: { lat: number; lng: number };
  duration: string;
  cost: number;
  notes: string;
}

export interface ItineraryDay {
  id: string;
  itineraryId: string;
  dayNumber: number;
  date: string;
  slots: DaySlot[];
  accommodation: string;
}

export interface Itinerary {
  id: string;
  userId: string;
  destinationId: string;
  startDate: string;
  endDate: string;
  budgetTier: string;
  days: ItineraryDay[];
  totalCost: number;
  createdAt: string;
}
