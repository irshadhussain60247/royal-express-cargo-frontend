import { Package } from '../../domain/entities';
import { PackageRepository } from '../../domain/repositories/PackageRepository';

export class MockPackageRepository implements PackageRepository {
    private packages: Package[] = [
        {
            id: '1',
            trackingNumber: 'CRG-782-901',
            status: 'in_transit',
            origin: 'New York, USA',
            destination: 'London, UK',
            weight: 12.5,
            estimatedDelivery: '2026-02-25',
            progress: 65,
        },
        {
            id: '2',
            trackingNumber: 'CRG-124-556',
            status: 'pending',
            origin: 'Berlin, Germany',
            destination: 'Paris, France',
            weight: 5.2,
            estimatedDelivery: '2026-02-27',
            progress: 10,
        },
        {
            id: '3',
            trackingNumber: 'CRG-889-210',
            status: 'delivered',
            origin: 'Tokyo, Japan',
            destination: 'Sydney, Australia',
            weight: 22.0,
            estimatedDelivery: '2026-02-20',
            progress: 100,
        },
    ];

    async getPackages(status?: string): Promise<Package[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                if (status && status !== 'ALL') {
                    resolve(this.packages.filter(p => p.status.toUpperCase() === status.toUpperCase()));
                } else {
                    resolve(this.packages);
                }
            }, 800);
        });
    }

    async getPackageById(id: string | number): Promise<Package | null> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const pkg = this.packages.find((p) => p.id.toString() === id.toString());
                resolve(pkg || null);
            }, 500);
        });
    }

    async trackPackage(trackingNumber: string): Promise<Package | null> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const pkg = this.packages.find((p) => p.trackingNumber === trackingNumber);
                resolve(pkg || null);
            }, 1000);
        });
    }

    async createPackage(data: Partial<Package>): Promise<Package> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newPkg: Package = {
                    id: (this.packages.length + 1).toString(),
                    trackingNumber: data.trackingNumber || `CRG-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}`,
                    status: data.status || 'pending',
                    origin: data.origin || '',
                    destination: data.destination || '',
                    weight: data.weight || 0,
                    estimatedDelivery: data.estimatedDelivery || '',
                    progress: data.progress || 0,
                    ...data
                };
                this.packages.push(newPkg);
                resolve(newPkg);
            }, 500);
        });
    }

    async updatePackage(id: string | number, data: Partial<Package>): Promise<Package> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = this.packages.findIndex(p => p.id.toString() === id.toString());
                if (index !== -1) {
                    this.packages[index] = { ...this.packages[index], ...data };
                    resolve(this.packages[index]);
                } else {
                    reject(new Error('Package not found'));
                }
            }, 500);
        });
    }

    async deletePackage(id: string | number): Promise<boolean> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const initialLength = this.packages.length;
                this.packages = this.packages.filter(p => p.id.toString() !== id.toString());
                resolve(this.packages.length < initialLength);
            }, 500);
        });
    }
}
