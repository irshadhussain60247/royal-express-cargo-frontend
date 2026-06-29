import { AuthRepository } from '../../domain/repositories/AuthRepository';
import { User } from '../../domain/entities';

export class MockAuthRepository implements AuthRepository {
    private currentUser: User | null = null;

    async login(email: string, password: string): Promise<User> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === 'admin@cargo.com' && password === 'admin123') {
                    this.currentUser = {
                        id: '1',
                        email: 'admin@cargo.com',
                        fullName: 'Admin User',
                        role: 'admin',
                    };
                    resolve(this.currentUser);
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 1000);
        });
    }

    async signup(fullName: string, email: string, _password: string): Promise<User> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newUser: User = {
                    id: Math.random().toString(36).substr(2, 9),
                    email,
                    fullName,
                    role: 'user',
                };
                resolve(newUser);
            }, 1000);
        });
    }

    async loginAsGuest(): Promise<User> {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.currentUser = {
                    id: 'guest',
                    email: 'guest@cargo.com',
                    fullName: 'Guest User',
                    role: 'guest',
                };
                resolve(this.currentUser);
            }, 500);
        });
    }

    async logout(): Promise<void> {
        this.currentUser = null;
        return Promise.resolve();
    }

    async getCurrentUser(): Promise<User | null> {
        return Promise.resolve(this.currentUser);
    }
}
