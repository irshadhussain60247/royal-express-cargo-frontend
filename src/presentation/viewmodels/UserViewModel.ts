import { User } from '../../domain/entities';
import { UserRepository } from '../../domain/repositories/UserRepository';

export class UserViewModel {
    constructor(private userRepository: UserRepository) { }

    async getUsers(): Promise<User[]> {
        try {
            return await this.userRepository.getUsers();
        } catch (error) {
            console.error('UserViewModel: Failed to fetch users', error);
            throw error;
        }
    }

    async createUser(data: { name: string; email: string; password?: string; role: string; shopId?: number | null }): Promise<User> {
        try {
            return await this.userRepository.createUser(data);
        } catch (error) {
            console.error('UserViewModel: Failed to create user', error);
            throw error;
        }
    }

    async updateUser(id: string | number, data: { name: string; email: string; password?: string; role: string; shopId?: number | null }): Promise<User> {
        try {
            return await this.userRepository.updateUser(id, data);
        } catch (error) {
            console.error('UserViewModel: Failed to update user', error);
            throw error;
        }
    }

    async deleteUser(id: string | number): Promise<boolean> {
        try {
            return await this.userRepository.deleteUser(id);
        } catch (error) {
            console.error('UserViewModel: Failed to delete user', error);
            throw error;
        }
    }
}
