import { Package } from '../../domain/entities';
import { PackageRepository } from '../../domain/repositories/PackageRepository';

export class ApiPackageRepository implements PackageRepository {
    private baseUrl = '/cargo/shipments';

    private getHeaders() {
        const token = sessionStorage.getItem('cargo_token');
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'accept': '*/*'
        };
    }

    private mapToPackage(dto: any): Package {
        return {
            id: dto.id,
            trackingNumber: dto.trackingNumber,
            status: dto.status?.toLowerCase() || 'pending',
            origin: dto.origin,
            destination: dto.destination,
            weight: dto.weight,
            estimatedDelivery: dto.eta || 'TBD',
            eta: dto.eta,
            shippedDate: dto.shippedDate,
            type: dto.type,
            progress: dto.progress || 0,
            userId: dto.userId,
            userName: dto.userName,
            userEmail: dto.userEmail,
            clientName: dto.clientName,
            clientPhone: dto.clientPhone,
            message: dto.message,
            shopId: dto.shopId,
            createdAt: dto.createdAt
        };
    }

    private mapToDto(pkg: Partial<Package>): any {
        return {
            trackingNumber: pkg.trackingNumber,
            status: pkg.status?.toUpperCase(),
            origin: pkg.origin,
            destination: pkg.destination,
            type: pkg.type,
            weight: pkg.weight?.toString(),
            eta: pkg.estimatedDelivery || pkg.eta,
            shippedDate: pkg.shippedDate,
            userId: pkg.userId,
            clientName: pkg.clientName,
            clientPhone: pkg.clientPhone,
            message: pkg.message,
            createReceipt: pkg.createReceipt,
            amount: pkg.amount,
            paymentMethod: pkg.paymentMethod,
            paymentStatus: pkg.paymentStatus,
            shopId: pkg.shopId
        };
    }

    async getPackages(status?: string): Promise<Package[]> {
        const url = status && status !== 'ALL' ? `${this.baseUrl}?status=${status.toUpperCase()}` : `${this.baseUrl}?status=ALL`;
        const response = await fetch(url, {
            method: 'GET',
            headers: this.getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch packages');
        }

        const data = await response.json();
        return data.map((item: any) => this.mapToPackage(item));
    }

    async getPackageById(id: string | number): Promise<Package | null> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'GET',
            headers: this.getHeaders(),
        });

        if (response.status === 404) return null;
        if (!response.ok) throw new Error('Failed to fetch package');

        const data = await response.json();
        return this.mapToPackage(data);
    }

    async trackPackage(trackingNumber: string): Promise<Package | null> {
        const response = await fetch(`${this.baseUrl}/tracking/${trackingNumber}`, {
            method: 'GET',
            headers: this.getHeaders(),
        });

        if (response.status === 404) return null;
        if (!response.ok) throw new Error('Failed to track package');

        const data = await response.json();
        return this.mapToPackage(data);
    }

    async createPackage(data: Partial<Package>): Promise<Package> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(this.mapToDto(data))
        });

        if (!response.ok) {
            throw new Error('Failed to create shipment');
        }

        const result = await response.json();
        return this.mapToPackage(result);
    }

    async updatePackage(id: string | number, data: Partial<Package>): Promise<Package> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(this.mapToDto(data))
        });

        if (!response.ok) {
            throw new Error('Failed to update shipment');
        }

        const result = await response.json();
        return this.mapToPackage(result);
    }

    async deletePackage(id: string | number): Promise<boolean> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
            headers: this.getHeaders()
        });

        return response.ok;
    }
}
