import { Receipt } from '../../domain/entities';
import { ReceiptRepository } from '../../domain/repositories/ReceiptRepository';

export class ReceiptViewModel {
    constructor(private receiptRepository: ReceiptRepository) { }

    async getReceipts(): Promise<Receipt[]> {
        return await this.receiptRepository.getReceipts();
    }

    async getReceiptById(id: string | number): Promise<Receipt | null> {
        return await this.receiptRepository.getReceiptById(id);
    }

    async createReceipt(data: Partial<Receipt>): Promise<Receipt> {
        return await this.receiptRepository.createReceipt(data);
    }

    async deleteReceipt(id: string | number): Promise<boolean> {
        return await this.receiptRepository.deleteReceipt(id);
    }

    async updateReceipt(id: string | number, data: Partial<Receipt>): Promise<Receipt> {
        return await this.receiptRepository.updateReceipt(id, data);
    }
}
