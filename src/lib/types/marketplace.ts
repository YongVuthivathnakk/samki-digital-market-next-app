// File: src/lib/types/marketplace.ts

// 1. THE PRODUCT: The heart of your marketplace
export interface Product {
  id: string; // Unique identifier (e.g., 'prod_xyz123')
  sellerId: string; // Links to the Seller
  name: string;
  description: string;
  price: number; // In base currency (e.g., USD cents: 2999 = $29.99)
  originalPrice?: number; // For showing "on sale" prices
  category: SkincareCategory;
  skinType: SkinType[]; // Array because a product can suit multiple types
  mainIngredients: string[]; // Key selling points for skincare
  concerns: SkinConcern[]; // What does it help with?
  imageUrls: string[]; // Array of image paths/URLs
  rating?: number; // Average rating (1-5)
  reviewCount?: number;
  stock: number;
  isFeatured: boolean;
  isOrganic: boolean;
  isCrueltyFree: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// 2. THE SELLER (Brand/Vendor)
export interface Seller {
  id: string;
  storeName: string;
  description: string;
  logoUrl: string;
  bannerUrl?: string;
  overallRating?: number;
  totalProducts: number;
  joinedDate: Date;
  isVerified: boolean; // Trust badge for consumers
  contactEmail: string;
  policies: {
    returnPolicy: string;
    shippingPolicy: string;
  };
}

// 3. THE USER/CONSUMER
export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  skinType?: SkinType;
  savedProducts: string[]; // Array of Product IDs
  orderHistory: string[]; // Array of Order IDs
}

// 4. THE ORDER
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: Address;
  createdAt: Date;
  estimatedDelivery?: Date;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  priceAtTime: number; // Snapshot of price when ordered
}

// 5. THE REVIEW
export interface Review {
  id: string;
  productId: string;
  userId: string;
  rating: number; // 1-5
  comment: string;
  skinType: SkinType; // Helpful for other buyers with similar skin
  createdAt: Date;
}

// ============= ENUMS & TYPES =============
// These are crucial for filtering in a skincare marketplace

export type SkincareCategory =
  | 'Cleanser'
  | 'Toner'
  | 'Serum'
  | 'Moisturizer'
  | 'Sunscreen'
  | 'Mask'
  | 'Eye Care'
  | 'Treatment'
  | 'Body Care'
  | 'Other';

export type SkinType =
  | 'Normal'
  | 'Dry'
  | 'Oily'
  | 'Combination'
  | 'Sensitive'
  | 'All';

export type SkinConcern =
  | 'Acne'
  | 'Aging'
  | 'Dark Spots'
  | 'Dryness'
  | 'Redness'
  | 'Dullness'
  | 'Pores'
  | 'Sensitivity';

export type OrderStatus =
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled'
  | 'Refunded';

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}