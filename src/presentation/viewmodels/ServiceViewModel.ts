import { PremiumService } from '../../domain/entities';
import { ServiceRepository } from '../../domain/repositories/ServiceRepository';

export class ServiceViewModel {
    constructor(private serviceRepository: ServiceRepository) {}

    async getPremiumServices(): Promise<PremiumService[]> {
        try {
            return await this.serviceRepository.getPremiumServices();
        } catch (error) {
            console.error('ServiceViewModel: Failed to fetch services', error);
            throw error;
        }
    }

    async deletePremiumService(id: string | number): Promise<void> {
        try {
            await this.serviceRepository.deletePremiumService(id);
        } catch (error) {
            console.error('ServiceViewModel: Failed to delete service', error);
            throw error;
        }
    }

    async updatePremiumService(id: string | number, service: Partial<PremiumService>): Promise<void> {
        try {
            await this.serviceRepository.updatePremiumService(id, service);
        } catch (error) {
            console.error('ServiceViewModel: Failed to update service', error);
            throw error;
        }
    }

    async createPremiumService(service: Partial<PremiumService>): Promise<void> {
        try {
            await this.serviceRepository.createPremiumService(service);
        } catch (error) {
            console.error('ServiceViewModel: Failed to create service', error);
            throw error;
        }
    }
}
