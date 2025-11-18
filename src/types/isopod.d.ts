// src/types/isopod.d.ts

export interface IsopodCareInfo {
  difficulty: 'easy' | 'medium' | 'hard';
  size: string;
  humidity: string;
  temperature: string;
  substrate: string;
  ventilation: string;
}

export interface Isopod {
  id: string;
  name: string; // Scientific name
  commonName?: string; // Optional common name
  description: string;
  imageUrl: string;
  care: IsopodCareInfo;
  breeding: string;
  morphs: string[];
  // Add other fields as needed, e.g., origin, diet, etc.
}

export interface IsopodSubmission {
  isopodName: string; // Common name from form
  species: string; // Scientific name from form
  description: string;
  habitat: string;
  difficulty: 'easy' | 'medium' | 'hard' | ''; // '' for initial select state
  imageUrl?: string; // Optional image URL
  // Add other submission-specific fields, e.g., submitterId, status, etc.
}
