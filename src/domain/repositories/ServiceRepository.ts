import { PremiumService } from '../entities';

export interface ServiceRepository {
    getPremiumServices(): Promise<PremiumService[]>;
    deletePremiumService(id: string | number): Promise<void>;
    updatePremiumService(id: string | number, service: Partial<PremiumService>): Promise<void>;
    createPremiumService(service: Partial<PremiumService>): Promise<void>;
}
