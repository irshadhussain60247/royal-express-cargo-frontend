import { User } from '../entities';

export interface AuthRepository {
    login(email: string, password: string): Promise<User>;
    signup(fullName: string, email: string, password: string): Promise<User>;
    loginAsGuest(): Promise<User>;
    logout(): Promise<void>;
    getCurrentUser(): Promise<User | null>;
}
