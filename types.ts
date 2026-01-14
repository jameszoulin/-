
export interface CarInfo {
  id: string;
  brand: string;
  model: string;
  year: string;
  description: string;
  specs: {
    acceleration: string;
    topSpeed: string;
    engine: string;
    power: string;
  };
  location?: string;
  timestamp: number;
  imageUrl: string;
}

export interface GeminiCarResponse {
  brand: string;
  model: string;
  year: string;
  description: string;
  acceleration: string;
  topSpeed: string;
  engine: string;
  power: string;
}

export enum Tab {
  Home = 'home',
  Explore = 'explore',
  Favorite = 'favorite',
  Profile = 'profile'
}
