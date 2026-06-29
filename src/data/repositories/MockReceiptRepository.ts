import { Receipt } from '../../domain/entities';
import { ReceiptRepository } from '../../domain/repositories/ReceiptRepository';

export class MockReceiptRepository implements ReceiptRepository {
    private receipts: Receipt[] = [];

    async getReceipts(): Promise<Receipt[]> {
        return new Promise((resolve) => {
            setTimeout(() => resolve(this.receipts), 500);
        });
    }

    async getReceiptById(id: string | number): Promise<Receipt | null> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const receipt = this.receipts.find(r => r.id.toString() === id.toString());
                resolve(receipt || null);
            }, 300);
        });
    }

    async createReceipt(data: Partial<Receipt>): Promise<Receipt> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newReceipt: Receipt = {
                    id: (this.receipts.length + 1).toString(),
                    receiptNumber: `REC-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                    shipmentId: data.shipmentId,
                    trackingNumber: data.trackingNumber || '',
                    amount: data.amount || 0,
                    paymentMethod: data.paymentMethod || 'Cash',
                    paymentStatus: data.paymentStatus || 'PAID',
                    userId: data.userId,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    shopId: data.shopId,
                    clientName: data.clientName,
                    clientPhone: data.clientPhone,
                };
                this.receipts.push(newReceipt);
                resolve(newReceipt);
            }, 300);
        });
    }

    async updateReceipt(id: string | number, data: Partial<Receipt>): Promise<Receipt> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const idx = this.receipts.findIndex(r => r.id.toString() === id.toString());
                if (idx === -1) {
                    reject(new Error('Receipt not found'));
                    return;
                }
                const updatedReceipt: Receipt = {
                    ...this.receipts[idx],
                    trackingNumber: data.trackingNumber !== undefined ? data.trackingNumber : this.receipts[idx].trackingNumber,
                    amount: data.amount !== undefined ? data.amount : this.receipts[idx].amount,
                    paymentMethod: data.paymentMethod !== undefined ? data.paymentMethod : this.receipts[idx].paymentMethod,
                    paymentStatus: data.paymentStatus !== undefined ? data.paymentStatus : this.receipts[idx].paymentStatus,
                    userId: data.userId !== undefined ? data.userId : this.receipts[idx].userId,
                    shipmentId: data.shipmentId !== undefined ? data.shipmentId : this.receipts[idx].shipmentId,
                    shopId: data.shopId !== undefined ? data.shopId : this.receipts[idx].shopId,
                    clientName: data.clientName !== undefined ? data.clientName : this.receipts[idx].clientName,
                    clientPhone: data.clientPhone !== undefined ? data.clientPhone : this.receipts[idx].clientPhone,
                    updatedAt: new Date().toISOString(),
                };
                this.receipts[idx] = updatedReceipt;
                resolve(updatedReceipt);
            }, 300);
        });
    }

    async deleteReceipt(id: string | number): Promise<boolean> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const initialLength = this.receipts.length;
                this.receipts = this.receipts.filter(r => r.id.toString() !== id.toString());
                resolve(this.receipts.length < initialLength);
            }, 300);
        });
    }
}
