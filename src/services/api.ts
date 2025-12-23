import type { Product, SuggestionResponse } from '../types';

const PRODUCTS_API = 'https://fakestoreapi.com/products';
const SUGGESTIONS_API = 'https://dummyjson.com/products/search';

// Fetch all products from fakestoreapi
export const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch(PRODUCTS_API);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.statusText}`);
  }
  return response.json();
};

// Fetch suggestions from dummyjson
export const fetchSuggestions = async (query: string): Promise<SuggestionResponse> => {
  const url = `${SUGGESTIONS_API}?q=${encodeURIComponent(query)}&limit=10`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch suggestions: ${response.statusText}`);
  }
  return response.json();
};

