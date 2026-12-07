export enum StockStatus {
  IN_STOCK = 'In Stock',
  LOW_STOCK = 'Low Stock',
  OUT_OF_STOCK = 'Out of Stock'
}

export enum StoreType {
  ONLINE = 'Online',
  OFFLINE = 'Local Store'
}

export interface StorePrice {
  storeName: string;
  price: number;
  currency: string;
  stockStatus: StockStatus;
  type: StoreType;
  location?: string;
  lastUpdated: string;
  url?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  lowestPrice: number;
  currency: string;
  rating: number;
  reviews: number;
  stores: StorePrice[];
  priceHistory: { date: string; price: number }[];
}

export interface NotificationAlert {
  id: string;
  productId: string;
  productName: string;
  targetPrice: number;
  active: boolean;
}

export type ViewState = 'HOME' | 'SEARCH' | 'PRODUCT_DETAIL' | 'ADMIN' | 'NOTIFICATIONS' | 'DEV_GUIDE';