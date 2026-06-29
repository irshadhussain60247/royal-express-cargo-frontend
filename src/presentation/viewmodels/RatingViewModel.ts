import { Rating } from '../../domain/entities';
import { RatingRepository } from '../../domain/repositories/RatingRepository';

export class RatingViewModel {
    constructor(private repository: RatingRepository) {}

    async getRatings(): Promise<Rating[]> {
        return await this.repository.getRatings();
    }

    async postRating(rating: Omit<Rating, 'id'>): Promise<Rating> {
        return await this.repository.postRating(rating);
    }

    async updateRating(id: number, rating: Omit<Rating, 'id'>): Promise<Rating> {
        return await this.repository.updateRating(id, rating);
    }

    async deleteRating(id: number): Promise<void> {
        return await this.repository.deleteRating(id);
    }
}
