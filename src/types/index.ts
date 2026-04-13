export interface Movie {
  id: number;
  title: string;
  synopsis: string;
  genre: string;
  imageUrl: string;
  rating: string;
  runtimeHours: number;
  runtimeMinutes: number;
  releaseDate: string;
}

export interface Review {
  id: number;
  content: string;
  rating: number;
  criticName: string;
}
