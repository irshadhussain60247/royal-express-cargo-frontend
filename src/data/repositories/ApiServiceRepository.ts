import { PremiumService } from '../../domain/entities';
import { ServiceRepository } from '../../domain/repositories/ServiceRepository';

export class ApiServiceRepository implements ServiceRepository {
    private baseUrl = '/cargo/premium-services';

    private getHeaders() {
        const token = sessionStorage.getItem('cargo_token');
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'accept': '*/*'
        };
    }

    async getPremiumServices(): Promise<PremiumService[]> {
        const response = await fetch(this.baseUrl, {
            method: 'GET',
            headers: this.getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch premium services');
        }

        const rawData = await response.json();
        console.log('DEBUG: Premium Services Raw Data:', rawData);
        
        // Handle both direct array and wrapped data
        const data = Array.isArray(rawData) ? rawData : (rawData.data || rawData.content || []);
        
        if (!Array.isArray(data)) {
            console.error('ApiServiceRepository: Expected data to be an array but got:', typeof data);
            return [];
        }

        return data.map((dto: any) => ({
            id: dto.id,
            name: dto.title || dto.name || dto.serviceName || 'Unnamed Service',
            title: dto.title,
            description: dto.description || dto.desc || dto.serviceDescription || 'No description available',
            icon: dto.icon || 'Sparkles',
            image: dto.image,
            price: dto.price || dto.servicePrice || 'Premium',
            status: dto.status,
            isActive: dto.status === 'Active' || dto.isActive === true
        }));
    }

    async deletePremiumService(id: string | number): Promise<void> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
            headers: this.getHeaders(),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Failed to delete premium service');
        }
    }

    async updatePremiumService(id: string | number, service: Partial<PremiumService>): Promise<void> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify({
                id: 0, // Backend expects 0 in body for some reason, as per user's example
                title: service.title || service.name,
                description: service.description,
                image: service.image,
                status: service.status
            }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Failed to update premium service');
        }
    }

    async createPremiumService(service: Partial<PremiumService>): Promise<void> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify({
                id: 10, // Default ID as per user example
                title: service.title || service.name,
                description: service.description,
                image: service.image,
                status: service.status
            }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Failed to create premium service');
        }
    }
}
