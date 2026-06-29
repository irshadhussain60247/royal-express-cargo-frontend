import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../../domain/entities';
import { AuthViewModel } from '../viewmodels/AuthViewModel';
import { PackageViewModel } from '../viewmodels/PackageViewModel';
import { UserViewModel } from '../viewmodels/UserViewModel';
import { ServiceViewModel } from '../viewmodels/ServiceViewModel';
import { RatingViewModel } from '../viewmodels/RatingViewModel';
import { ReceiptViewModel } from '../viewmodels/ReceiptViewModel';
import { AuthUseCase } from '../../domain/usecases/AuthUseCase';
import { ApiPackageRepository } from '../../data/repositories/ApiPackageRepository';
import { ApiUserRepository } from '../../data/repositories/ApiUserRepository';
import { ApiServiceRepository } from '../../data/repositories/ApiServiceRepository';
import { ApiRatingRepository } from '../../data/repositories/ApiRatingRepository';
import { ApiReceiptRepository } from '../../data/repositories/ApiReceiptRepository';
import { MockAuthRepository } from '../../data/repositories/MockAuthRepository';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    authViewModel: AuthViewModel;
    packageViewModel: PackageViewModel;
    userViewModel: UserViewModel;
    serviceViewModel: ServiceViewModel;
    ratingViewModel: RatingViewModel;
    receiptViewModel: ReceiptViewModel;
    setUser: (user: User | null) => void;
    logout: () => Promise<void>;
}

const authRepository = new MockAuthRepository();
const authUseCase = new AuthUseCase(authRepository);
const authViewModel = new AuthViewModel(authUseCase);

const packageRepository = new ApiPackageRepository();
const packageViewModel = new PackageViewModel(packageRepository);

const userRepository = new ApiUserRepository();
const userViewModel = new UserViewModel(userRepository);

const serviceRepository = new ApiServiceRepository();
const serviceViewModel = new ServiceViewModel(serviceRepository);

const ratingRepository = new ApiRatingRepository();
const ratingViewModel = new RatingViewModel(ratingRepository);

const receiptRepository = new ApiReceiptRepository();
const receiptViewModel = new ReceiptViewModel(receiptRepository);

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = () => {
            try {
                // Read from sessionStorage on mount
                const storedUser = sessionStorage.getItem('cargo_user');
                const storedToken = sessionStorage.getItem('cargo_token');

                if (storedUser && storedToken) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error('Failed to parse user from sessionStorage', error);
                sessionStorage.removeItem('cargo_user');
                sessionStorage.removeItem('cargo_token');
            } finally {
                setLoading(false);
            }
        };
        checkUser();
    }, []);

    const logout = async () => {
        try {
            // Remove user from sessionStorage and state
            sessionStorage.removeItem('cargo_user');
            sessionStorage.removeItem('cargo_token');
            setUser(null);
        } catch (error) {
            console.error('Logout failed', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, authViewModel, packageViewModel, userViewModel, serviceViewModel, ratingViewModel, receiptViewModel, setUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
