import { Rating } from '../../domain/entities';
import { RatingRepository } from '../../domain/repositories/RatingRepository';

export class ApiRatingRepository implements RatingRepository {
    private baseUrl = '/cargo/ratings';

    async getRatings(): Promise<Rating[]> {
        const response = await fetch(this.baseUrl, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'accept': '*/*'
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch ratings');
        }

        const data = await response.json();
        return data as Rating[];
    }

    async postRating(rating: Omit<Rating, 'id'>): Promise<Rating> {
        const token = sessionStorage.getItem('cargo_token');
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'accept': '*/*',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                ...rating,
                id: 0
            })
        });

        if (!response.ok) {
            throw new Error('Failed to post rating');
        }

        const data = await response.json();
        return data as Rating;
    }

    async updateRating(id: number, rating: Omit<Rating, 'id'>): Promise<Rating> {
        const token = sessionStorage.getItem('cargo_token');
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'accept': '*/*',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                ...rating,
                id: 0
            })
        });

        if (!response.ok) {
            throw new Error('Failed to update rating');
        }

        const data = await response.json();
        return data as Rating;
    }

    async deleteRating(id: number): Promise<void> {
        const token = sessionStorage.getItem('cargo_token');
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
            headers: {
                'accept': '*/*',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Failed to delete rating');
        }
    }
}
