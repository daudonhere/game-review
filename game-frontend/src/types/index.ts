export interface Game {
  id: string;
  title: string;
  platform?: string;
  genre?: string;
  imageUrl?: string;
  description?: string;
}

export interface Review {
  id: string;
  gameId: string;
  reviewerName: string;
  /** Rating from 1 to 5 stars. */
  rating: number;
  text: string;
  /** ISO 8601 date string. */
  createdAt: string;
}

export interface ReviewInput {
  reviewerName: string;
  rating: number;
  text: string;
}

export interface ReviewFormState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof ReviewInput, string>>;
}
