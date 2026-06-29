import { User } from '../entities';

export interface UserRepository {
    getUsers(): Promise<User[]>;
    createUser(data: { name: string; email: string; password?: string; role: string; shopId?: number | null }): Promise<User>;
    updateUser(id: string | number, data: { name: string; email: string; password?: string; role: string; shopId?: number | null }): Promise<User>;
    deleteUser(id: string | number): Promise<boolean>;
}
