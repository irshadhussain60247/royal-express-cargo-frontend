import { Package } from '../entities';

export interface PackageRepository {
    getPackages(status?: string): Promise<Package[]>;
    getPackageById(id: string | number): Promise<Package | null>;
    trackPackage(trackingNumber: string): Promise<Package | null>;
    createPackage(data: Partial<Package>): Promise<Package>;
    updatePackage(id: string | number, data: Partial<Package>): Promise<Package>;
    deletePackage(id: string | number): Promise<boolean>;
}
