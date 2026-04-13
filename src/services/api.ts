import type { Movie, Review } from '../types';

// In dev, Vite proxies /api -> http://localhost:5148 (no CORS needed)
// In production, set VITE_API_URL to the deployed backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Fetch all movies
   */
  async getMovies(): Promise<Movie[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/movies`);
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching movies:', error);
      throw error;
    }
  }

  /**
   * Fetch a single movie by ID
   */
  async getMovie(movieId: number): Promise<Movie> {
    try {
      const response = await fetch(`${this.baseUrl}/api/movies/${movieId}`);
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching movie ${movieId}:`, error);
      throw error;
    }
  }

  /**
   * Fetch reviews for a movie
   */
  async getMovieReviews(movieId: number): Promise<Review[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/movies/${movieId}/reviews`);
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching reviews for movie ${movieId}:`, error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient();
