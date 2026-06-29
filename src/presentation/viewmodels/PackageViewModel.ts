import { Package } from '../../domain/entities';
import { PackageRepository } from '../../domain/repositories/PackageRepository';

export class PackageViewModel {
    constructor(private packageRepository: PackageRepository) { }

    async getPackages(status?: string): Promise<Package[]> {
        return await this.packageRepository.getPackages(status);
    }

    async getPackageById(id: string | number): Promise<Package | null> {
        return await this.packageRepository.getPackageById(id);
    }

    async trackPackage(trackingNumber: string): Promise<Package | null> {
        return await this.packageRepository.trackPackage(trackingNumber);
    }

    async createPackage(data: Partial<Package>): Promise<Package> {
        return await this.packageRepository.createPackage(data);
    }

    async updatePackage(id: string | number, data: Partial<Package>): Promise<Package> {
        return await this.packageRepository.updatePackage(id, data);
    }

    async deletePackage(id: string | number): Promise<boolean> {
        return await this.packageRepository.deletePackage(id);
    }
}
