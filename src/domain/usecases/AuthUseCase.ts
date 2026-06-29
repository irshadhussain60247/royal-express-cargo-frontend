import { AuthRepository } from '../repositories/AuthRepository';
import { User } from '../entities';

export class AuthUseCase {
    constructor(private authRepository: AuthRepository) { }

    async login(email: string, password: string): Promise<User> {
        return this.authRepository.login(email, password);
    }

    async signup(fullName: string, email: string, password: string): Promise<User> {
        return this.authRepository.signup(fullName, email, password);
    }

    async loginAsGuest(): Promise<User> {
        return this.authRepository.loginAsGuest();
    }

    async logout(): Promise<void> {
        return this.authRepository.logout();
    }

    async getCurrentUser(): Promise<User | null> {
        return this.authRepository.getCurrentUser();
    }
}
