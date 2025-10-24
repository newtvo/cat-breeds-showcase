// TypeScript interfaces for The Cat API

export interface Breed {
  id: string;
  name: string;
  temperament: string;
  origin: string;
  description: string;
  life_span: string;
  weight: {
    imperial: string;
    metric: string;
  };
  wikipedia_url?: string;
  
  // Personality traits (1-5 scale)
  adaptability?: number;
  affection_level?: number;
  child_friendly?: number;
  dog_friendly?: number;
  energy_level?: number;
  grooming?: number;
  health_issues?: number;
  intelligence?: number;
  shedding_level?: number;
  social_needs?: number;
  stranger_friendly?: number;
  vocalisation?: number;
  
  // Alternative names
  alt_names?: string;
  
  // Country code
  country_code?: string;
  country_codes?: string;
  
  // Rare/Natural/etc
  rare?: number;
  rex?: number;
  suppressed_tail?: number;
  short_legs?: number;
  hypoallergenic?: number;
  experimental?: number;
  hairless?: number;
  natural?: number;
  
  // Image
  image?: {
    id: string;
    width: number;
    height: number;
    url: string;
  };
  
  // Reference image ID
  reference_image_id?: string;
}

export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
  breeds?: Breed[];
}

export interface SearchParams {
  query?: string;
  origin?: string;
  temperament?: string;
}
