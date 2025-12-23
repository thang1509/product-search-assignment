// Product types for fakestoreapi.com
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// Suggestion types for dummyjson.com
export interface Suggestion {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

export interface SuggestionResponse {
  products: Suggestion[];
  total: number;
  skip: number;
  limit: number;
}

