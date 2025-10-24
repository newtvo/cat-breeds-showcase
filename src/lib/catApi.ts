// API utility functions for The Cat API

import axios from 'axios';
import { Breed, CatImage } from './types';

const API_KEY = process.env.NEXT_PUBLIC_CAT_API_KEY;
const BASE_URL = 'https://api.thecatapi.com/v1';

// Create axios instance with default config
const catApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-api-key': API_KEY || '',
  },
});

/**
 * Fetch all cat breeds
 */
export async function getAllBreeds(): Promise<Breed[]> {
  try {
    const response = await catApi.get<Breed[]>('/breeds');
    return response.data;
  } catch (error) {
    console.error('Error fetching breeds:', error);
    throw new Error('Failed to fetch cat breeds');
  }
}

/**
 * Fetch a single breed by ID
 */
export async function getBreedById(breedId: string): Promise<Breed> {
  try {
    const response = await catApi.get<Breed>(`/breeds/${breedId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching breed ${breedId}:`, error);
    throw new Error(`Failed to fetch breed: ${breedId}`);
  }
}

/**
 * Search breeds by name
 */
export async function searchBreeds(query: string): Promise<Breed[]> {
  try {
    const response = await catApi.get<Breed[]>('/breeds/search', {
      params: { q: query },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching breeds:', error);
    throw new Error('Failed to search cat breeds');
  }
}

/**
 * Get images for a specific breed
 */
export async function getBreedImages(breedId: string, limit: number = 5): Promise<CatImage[]> {
  try {
    const response = await catApi.get<CatImage[]>('/images/search', {
      params: {
        breed_ids: breedId,
        limit,
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching images for breed ${breedId}:`, error);
    throw new Error('Failed to fetch breed images');
  }
}

/**
 * Get a random cat image
 */
export async function getRandomCatImage(): Promise<CatImage> {
  try {
    const response = await catApi.get<CatImage[]>('/images/search', {
      params: { limit: 1 },
    });
    return response.data[0];
  } catch (error) {
    console.error('Error fetching random cat image:', error);
    throw new Error('Failed to fetch random cat image');
  }
}
