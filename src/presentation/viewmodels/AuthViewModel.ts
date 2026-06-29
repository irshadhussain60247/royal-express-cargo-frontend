import { AuthUseCase } from '../../domain/usecases/AuthUseCase';
import { User } from '../../domain/entities';

export class AuthViewModel {
    constructor(private authUseCase: AuthUseCase) { }

    async login(email: string, password: string): Promise<User> {
        try {
            return await this.authUseCase.login(email, password);
        } catch (error) {
            throw error;
        }
    }

    async signup(fullName: string, email: string, password: string): Promise<User> {
        try {
            return await this.authUseCase.signup(fullName, email, password);
        } catch (error) {
            throw error;
        }
    }

    async loginAsGuest(): Promise<User> {
        return await this.authUseCase.loginAsGuest();
    }

    async logout(): Promise<void> {
        await this.authUseCase.logout();
    }

    async getCurrentUser(): Promise<User | null> {
        return await this.authUseCase.getCurrentUser();
    }
}
