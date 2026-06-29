import { Rating } from '../entities';

export interface RatingRepository {
    getRatings(): Promise<Rating[]>;
    postRating(rating: Omit<Rating, 'id'>): Promise<Rating>;
    updateRating(id: number, rating: Omit<Rating, 'id'>): Promise<Rating>;
    deleteRating(id: number): Promise<void>;
}
