import { Receipt } from '../entities';

export interface ReceiptRepository {
    getReceipts(): Promise<Receipt[]>;
    getReceiptById(id: string | number): Promise<Receipt | null>;
    createReceipt(data: Partial<Receipt>): Promise<Receipt>;
    updateReceipt(id: string | number, data: Partial<Receipt>): Promise<Receipt>;
    deleteReceipt(id: string | number): Promise<boolean>;
}
