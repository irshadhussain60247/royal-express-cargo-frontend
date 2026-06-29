import { User } from '../../domain/entities';
import { UserRepository } from '../../domain/repositories/UserRepository';

export class ApiUserRepository implements UserRepository {
    private baseUrl = '/cargo/admin';

    private getHeaders() {
        const token = sessionStorage.getItem('cargo_token');
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'accept': '*/*'
        };
    }

    async getUsers(): Promise<User[]> {
        const response = await fetch(`${this.baseUrl}/users`, {
            method: 'GET',
            headers: this.getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch users');
        }

        const data = await response.json();
        // Assuming the backend returns an array of users matching our User entity
        return data.map((dto: any) => ({
            id: dto.id,
            email: dto.email,
            fullName: dto.fullName || dto.name, // Handle potential backend naming differences
            role: dto.role?.toLowerCase() || 'user',
            shopId: dto.shopId
        }));
    }

    async createUser(data: { name: string; email: string; password?: string; role: string; shopId?: number | null }): Promise<User> {
        const response = await fetch(`${this.baseUrl}/users`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.message || 'Failed to create user');
        }

        const dto = await response.json();
        return {
            id: dto.id,
            email: dto.email,
            fullName: dto.fullName || dto.name,
            role: dto.role?.toLowerCase() || 'user'
        };
    }

    async updateUser(id: string | number, data: { name: string; email: string; password?: string; role: string; shopId?: number | null }): Promise<User> {
        const response = await fetch(`${this.baseUrl}/users/${id}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.message || 'Failed to update user');
        }

        const dto = await response.json();
        return {
            id: dto.id,
            email: dto.email,
            fullName: dto.fullName || dto.name,
            role: dto.role?.toLowerCase() || 'user'
        };
    }

    async deleteUser(id: string | number): Promise<boolean> {
        const response = await fetch(`${this.baseUrl}/users/${id}`, {
            method: 'DELETE',
            headers: this.getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to delete user');
        }

        return true;
    }
}
