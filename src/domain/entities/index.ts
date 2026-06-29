export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'super_admin' | 'sub_admin' | 'user' | 'guest' | 'admin'; // Keeping 'admin' for backward compatibility during transition
  shopId?: string | number | null;
}

export interface Package {
  id: string | number;
  trackingNumber: string;
  status: string; // Flexible since we'll receive UPPERCASE from backend but UI might use lowercase
  origin: string;
  destination: string;
  weight: number | string;
  estimatedDelivery?: string;
  eta?: string; // Backend field
  shippedDate?: string;
  type?: string;
  progress?: number;
  userId?: string | number;
  userName?: string;
  userEmail?: string;
  clientName?: string;
  clientPhone?: string;
  message?: string;
  createReceipt?: boolean;
  amount?: number | string;
  paymentMethod?: string;
  paymentStatus?: string;
  shopId?: string | number;
  createdAt?: string;
}

export interface Rating {
  id: number;
  ratingStar: number;
  reviewText: string;
  userPic: string;
  name: string;
  desc: string;
}

export interface PremiumService {
  id: string | number;
  name?: string;
  title?: string;
  description: string;
  icon?: string;
  image?: string;
  price?: string | number;
  status?: string;
  isActive?: boolean;
}

export interface Receipt {
  id: string | number;
  receiptNumber: string;
  shipmentId?: string | number;
  trackingNumber: string;
  amount: number | string;
  paymentMethod: string;
  paymentStatus: string;
  userId?: string | number;
  userName?: string;
  userEmail?: string;
  createdAt?: string;
  updatedAt?: string;
  shipment?: Package;
  shopId?: string | number;
  clientName?: string;
  clientPhone?: string;
}

