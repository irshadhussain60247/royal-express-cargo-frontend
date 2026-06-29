import { Receipt } from '../../domain/entities';
import { ReceiptRepository } from '../../domain/repositories/ReceiptRepository';

export class ApiReceiptRepository implements ReceiptRepository {
    private baseUrl = '/cargo/receipts';

    private getHeaders() {
        const token = sessionStorage.getItem('cargo_token');
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'accept': '*/*'
        };
    }

    private mapToReceipt(dto: any): Receipt {
        return {
            id: dto.id,
            receiptNumber: dto.receiptNumber,
            shipmentId: dto.shipmentId,
            trackingNumber: dto.trackingNumber,
            amount: dto.amount,
            paymentMethod: dto.paymentMethod || 'Cash',
            paymentStatus: dto.paymentStatus || 'PAID',
            userId: dto.userId,
            userName: dto.userName,
            userEmail: dto.userEmail,
            clientName: dto.clientName,
            clientPhone: dto.clientPhone,
            createdAt: dto.createdAt,
            updatedAt: dto.updatedAt,
            shipment: dto.shipment ? {
                id: dto.shipment.id,
                trackingNumber: dto.shipment.trackingNumber,
                origin: dto.shipment.origin,
                destination: dto.shipment.destination,
                type: dto.shipment.type,
                weight: dto.shipment.weight,
                eta: dto.shipment.eta,
                estimatedDelivery: dto.shipment.eta || 'TBD',
                clientPhone: dto.shipment.clientPhone,
                status: 'pending'
            } : undefined,
            shopId: dto.shopId
        };
    }

    async getReceipts(): Promise<Receipt[]> {
        const response = await fetch(this.baseUrl, {
            method: 'GET',
            headers: this.getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch receipts');
        }

        const data = await response.json();
        return data.map((item: any) => this.mapToReceipt(item));
    }

    async getReceiptById(id: string | number): Promise<Receipt | null> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'GET',
            headers: this.getHeaders(),
        });

        if (response.status === 404) return null;
        if (!response.ok) throw new Error('Failed to fetch receipt');

        const data = await response.json();
        return this.mapToReceipt(data);
    }

    private mapToDto(receipt: Partial<Receipt>): any {
        return {
            trackingNumber: receipt.trackingNumber,
            amount: receipt.amount,
            paymentMethod: receipt.paymentMethod,
            paymentStatus: receipt.paymentStatus,
            userId: receipt.userId,
            shipmentId: receipt.shipmentId,
            shopId: receipt.shopId,
            clientName: receipt.clientName,
            clientPhone: receipt.clientPhone
        };
    }

    async createReceipt(data: Partial<Receipt>): Promise<Receipt> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(this.mapToDto(data))
        });

        if (!response.ok) {
            throw new Error('Failed to create manual receipt');
        }

        const result = await response.json();
        return this.mapToReceipt(result);
    }

    async updateReceipt(id: string | number, data: Partial<Receipt>): Promise<Receipt> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(this.mapToDto(data))
        });

        if (!response.ok) {
            throw new Error('Failed to update receipt');
        }

        const result = await response.json();
        return this.mapToReceipt(result);
    }

    async deleteReceipt(id: string | number): Promise<boolean> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
            headers: this.getHeaders()
        });

        return response.ok;
    }
}
