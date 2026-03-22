// File: src/lib/data/mockData.ts
import { Product, Seller, Order, Review, User } from '../types/marketplace';

const mockSellers: Seller[] = [
  {
    id: 'seller_001',
    storeName: 'Glow Theory',
    description: 'Science-backed skincare with natural ingredients. Dermatologist tested.',
    logoUrl: '/images/icons/glow-theory-logo.png',
    overallRating: 4.7,
    totalProducts: 24,
    joinedDate: new Date('2023-05-15'),
    isVerified: true,
    contactEmail: 'hello@glowtheory.com',
    policies: {
      returnPolicy: '30-day return policy on unopened products',
      shippingPolicy: 'Free shipping on orders over $50',
    },
  },
  {
    id: 'seller_002',
    storeName: 'Forest Essence',
    description: '100% organic, sustainably sourced botanical skincare.',
    logoUrl: '/images/icons/forest-essence-logo.png',
    overallRating: 4.9,
    totalProducts: 18,
    joinedDate: new Date('2022-11-30'),
    isVerified: true,
    contactEmail: 'care@forestessence.com',
    policies: {
      returnPolicy: 'Full refund within 60 days',
      shippingPolicy: 'Carbon-neutral shipping worldwide',
    },
  },
];

export const mockProducts: Product[] = [
  {
    id: 'prod_001',
    sellerId: 'seller_001',
    name: 'Hyaluronic Acid Serum',
    description: 'Ultra-hydrating serum with 3 types of hyaluronic acid for plump, dewy skin.',
    price: 3499, // $34.99
    originalPrice: 4299,
    category: 'Serum',
    skinType: ['Dry', 'Normal', 'Combination', 'Sensitive'],
    mainIngredients: ['Hyaluronic Acid', 'Vitamin B5', 'Aloe Vera'],
    concerns: ['Dryness', 'Dullness'],
    imageUrls: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&h=600&fit=crop',
    ],
    rating: 4.5,
    reviewCount: 128,
    stock: 150,
    isFeatured: true,
    isOrganic: false,
    isCrueltyFree: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-10'),
  },
  {
    id: 'prod_002',
    sellerId: 'seller_002',
    name: 'Green Tea Matcha Cleanser',
    description: 'Gentle foaming cleanser with antioxidant-rich matcha and green tea extract.',
    price: 2499, // $24.99
    category: 'Cleanser',
    skinType: ['Oily', 'Combination', 'Sensitive'],
    mainIngredients: ['Matcha Powder', 'Green Tea Extract', 'Willow Bark'],
    concerns: ['Acne', 'Pores', 'Redness'],
    imageUrls: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop'],
    rating: 4.8,
    reviewCount: 89,
    stock: 75,
    isFeatured: true,
    isOrganic: true,
    isCrueltyFree: true,
    createdAt: new Date('2023-08-22'),
    updatedAt: new Date('2024-02-28'),
  },
  {
    id: 'prod_003',
    sellerId: 'seller_001',
    name: 'Retinol Night Cream',
    description: 'Advanced anti-aging treatment with encapsulated retinol for visible results.',
    price: 5499, // $54.99
    category: 'Moisturizer',
    skinType: ['Normal', 'Dry', 'Combination'],
    mainIngredients: ['Encapsulated Retinol', 'Niacinamide', 'Squalane'],
    concerns: ['Aging', 'Dark Spots', 'Dullness'],
    imageUrls: ['https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop'],
    rating: 4.3,
    reviewCount: 64,
    stock: 40,
    isFeatured: false,
    isOrganic: false,
    isCrueltyFree: true,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-03-15'),
  },
  {
    id: 'prod_004',
    sellerId: 'seller_002',
    name: 'Rose Hip Facial Oil',
    description: 'Cold-pressed organic rosehip oil rich in vitamins A & C for radiant skin.',
    price: 2899, // $28.99
    category: 'Serum',
    skinType: ['Dry', 'Normal', 'Sensitive'],
    mainIngredients: ['Rosehip Oil', 'Vitamin C', 'Vitamin A'],
    concerns: ['Dark Spots', 'Dryness', 'Aging'],
    imageUrls: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=600&fit=crop'],
    rating: 4.7,
    reviewCount: 203,
    stock: 95,
    isFeatured: true,
    isOrganic: true,
    isCrueltyFree: true,
    createdAt: new Date('2023-11-05'),
    updatedAt: new Date('2024-04-01'),
  },
  {
    id: 'prod_005',
    sellerId: 'seller_001',
    name: 'Mineral Sunscreen SPF 50',
    description: 'Lightweight zinc oxide sunscreen with no white cast. Reef-safe formula.',
    price: 3299, // $32.99
    category: 'Sunscreen',
    skinType: ['All'],
    mainIngredients: ['Zinc Oxide', 'Niacinamide', 'Vitamin E'],
    concerns: ['Aging', 'Dark Spots', 'Sensitivity'],
    imageUrls: ['https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600&h=600&fit=crop'],
    rating: 4.6,
    reviewCount: 312,
    stock: 200,
    isFeatured: true,
    isOrganic: false,
    isCrueltyFree: true,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-05-12'),
  },
  {
    id: 'prod_006',
    sellerId: 'seller_002',
    name: 'Chamomile Calming Toner',
    description: 'Alcohol-free toner with chamomile and centella to soothe irritated skin.',
    price: 1999, // $19.99
    category: 'Toner',
    skinType: ['Sensitive', 'Dry', 'Normal'],
    mainIngredients: ['Chamomile Extract', 'Centella Asiatica', 'Panthenol'],
    concerns: ['Redness', 'Sensitivity', 'Dryness'],
    imageUrls: ['https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=600&fit=crop'],
    rating: 4.4,
    reviewCount: 76,
    stock: 60,
    isFeatured: false,
    isOrganic: true,
    isCrueltyFree: true,
    createdAt: new Date('2024-03-05'),
    updatedAt: new Date('2024-06-01'),
  },
  {
    id: 'prod_007',
    sellerId: 'seller_001',
    name: 'Vitamin C Brightening Mask',
    description: 'Weekly treatment mask with 15% vitamin C complex for instant glow.',
    price: 3899, // $38.99
    originalPrice: 4599,
    category: 'Mask',
    skinType: ['Normal', 'Combination', 'Oily'],
    mainIngredients: ['Vitamin C', 'Kaolin Clay', 'Turmeric'],
    concerns: ['Dullness', 'Dark Spots', 'Pores'],
    imageUrls: ['https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=600&fit=crop'],
    rating: 4.2,
    reviewCount: 45,
    stock: 30,
    isFeatured: false,
    isOrganic: false,
    isCrueltyFree: true,
    createdAt: new Date('2024-04-15'),
    updatedAt: new Date('2024-07-20'),
  },
  {
    id: 'prod_008',
    sellerId: 'seller_002',
    name: 'Bakuchiol Eye Cream',
    description: 'Plant-based retinol alternative for delicate under-eye area. Reduces fine lines.',
    price: 4299, // $42.99
    category: 'Eye Care',
    skinType: ['All'],
    mainIngredients: ['Bakuchiol', 'Caffeine', 'Peptides'],
    concerns: ['Aging', 'Dryness', 'Dark Spots'],
    imageUrls: ['https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&h=600&fit=crop'],
    rating: 4.9,
    reviewCount: 167,
    stock: 55,
    isFeatured: false,
    isOrganic: true,
    isCrueltyFree: true,
    createdAt: new Date('2023-09-10'),
    updatedAt: new Date('2024-05-30'),
  },
  {
    id: 'prod_009',
    sellerId: 'seller_001',
    name: 'Salicylic Acid Spot Treatment',
    description: 'Targeted blemish treatment with 2% salicylic acid. Clears breakouts overnight.',
    price: 1699, // $16.99
    category: 'Treatment',
    skinType: ['Oily', 'Combination'],
    mainIngredients: ['Salicylic Acid', 'Tea Tree Oil', 'Zinc'],
    concerns: ['Acne', 'Pores'],
    imageUrls: ['https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=600&h=600&fit=crop'],
    rating: 4.1,
    reviewCount: 98,
    stock: 0,
    isFeatured: false,
    isOrganic: false,
    isCrueltyFree: true,
    createdAt: new Date('2024-02-28'),
    updatedAt: new Date('2024-08-05'),
  },
  {
    id: 'prod_010',
    sellerId: 'seller_002',
    name: 'Shea Butter Body Lotion',
    description: 'Rich body moisturizer with organic shea butter and lavender essential oil.',
    price: 2199, // $21.99
    category: 'Body Care',
    skinType: ['Dry', 'Normal'],
    mainIngredients: ['Shea Butter', 'Lavender Oil', 'Jojoba Oil'],
    concerns: ['Dryness', 'Sensitivity'],
    imageUrls: ['https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600&h=600&fit=crop'],
    rating: 4.6,
    reviewCount: 134,
    stock: 120,
    isFeatured: false,
    isOrganic: true,
    isCrueltyFree: true,
    createdAt: new Date('2023-12-01'),
    updatedAt: new Date('2024-06-15'),
  },
];

// Helper function to get a seller by ID
export function getSellerById(sellerId: string): Seller | undefined {
  return mockSellers.find(seller => seller.id === sellerId);
}

// Helper function to get all sellers
export function getAllSellers(): Seller[] {
  return mockSellers;
}

// Helper function to get featured products
export function getFeaturedProducts(): Product[] {
  return mockProducts.filter(product => product.isFeatured);
}

// Helper function to get products by seller
export function getProductsBySeller(sellerId: string): Product[] {
  return mockProducts.filter(product => product.sellerId === sellerId);
}

// Helper function to get product by ID
export function getProductById(productId: string): Product | undefined {
  return mockProducts.find(product => product.id === productId);
}

// ============= MOCK USER =============

export const mockUser: User = {
  id: 'user_001',
  name: 'Sarah Chen',
  email: 'sarah.chen@example.com',
  avatarUrl: '/images/testimonials/testimonial-1.jpg',
  skinType: 'Combination',
  savedProducts: ['prod_001', 'prod_004', 'prod_005'],
  orderHistory: ['order_001', 'order_002', 'order_003'],
};

// ============= MOCK ORDERS =============

export const mockOrders: Order[] = [
  {
    id: 'order_001',
    userId: 'user_001',
    items: [
      { productId: 'prod_001', quantity: 1, priceAtTime: 3499 },
      { productId: 'prod_006', quantity: 2, priceAtTime: 1999 },
    ],
    totalAmount: 7497,
    status: 'Delivered',
    shippingAddress: {
      street: '123 Bloom Street',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'US',
    },
    createdAt: new Date('2025-11-15'),
    estimatedDelivery: new Date('2025-11-22'),
  },
  {
    id: 'order_002',
    userId: 'user_001',
    items: [
      { productId: 'prod_005', quantity: 1, priceAtTime: 3299 },
    ],
    totalAmount: 3299,
    status: 'Shipped',
    shippingAddress: {
      street: '123 Bloom Street',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'US',
    },
    createdAt: new Date('2026-01-28'),
    estimatedDelivery: new Date('2026-02-04'),
  },
  {
    id: 'order_003',
    userId: 'user_001',
    items: [
      { productId: 'prod_004', quantity: 1, priceAtTime: 2899 },
      { productId: 'prod_002', quantity: 1, priceAtTime: 2499 },
    ],
    totalAmount: 5398,
    status: 'Processing',
    shippingAddress: {
      street: '123 Bloom Street',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'US',
    },
    createdAt: new Date('2026-02-18'),
  },
];

// ============= MOCK REVIEWS =============

export const mockReviews: Review[] = [
  {
    id: 'rev_001',
    productId: 'prod_001',
    userId: 'user_001',
    rating: 5,
    comment: 'This serum has completely transformed my skin! My face feels so plump and hydrated after just two weeks of use. The lightweight texture absorbs beautifully.',
    skinType: 'Combination',
    createdAt: new Date('2025-12-01'),
  },
  {
    id: 'rev_002',
    productId: 'prod_001',
    userId: 'user_002',
    rating: 4,
    comment: 'Great hydration, though I wish it came in a larger bottle. The results are noticeable — my fine lines are less visible.',
    skinType: 'Dry',
    createdAt: new Date('2025-11-20'),
  },
  {
    id: 'rev_003',
    productId: 'prod_001',
    userId: 'user_003',
    rating: 5,
    comment: 'Holy grail product. I\'ve tried dozens of hyaluronic acid serums and this one is by far the best. Not sticky at all!',
    skinType: 'Normal',
    createdAt: new Date('2026-01-05'),
  },
  {
    id: 'rev_004',
    productId: 'prod_002',
    userId: 'user_004',
    rating: 5,
    comment: 'The matcha cleanser is so gentle yet effective. Removes makeup without stripping my skin. Love the natural scent.',
    skinType: 'Sensitive',
    createdAt: new Date('2025-10-15'),
  },
  {
    id: 'rev_005',
    productId: 'prod_004',
    userId: 'user_005',
    rating: 4,
    comment: 'Beautiful oil that gives a natural glow. A little goes a long way. My dark spots have started to fade.',
    skinType: 'Dry',
    createdAt: new Date('2026-01-22'),
  },
];

export function getReviewsByProduct(productId: string): Review[] {
  return mockReviews.filter(r => r.productId === productId);
}

// ============= SELLER DASHBOARD STATS =============

export const mockDashboardStats = {
  totalRevenue: 12847600, // cents
  totalOrders: 347,
  totalProducts: 24,
  averageRating: 4.7,
  revenueChange: 12.5,
  ordersChange: 8.3,
  monthlyRevenue: [
    { month: 'Sep', revenue: 890000 },
    { month: 'Oct', revenue: 1120000 },
    { month: 'Nov', revenue: 1340000 },
    { month: 'Dec', revenue: 1560000 },
    { month: 'Jan', revenue: 1230000 },
    { month: 'Feb', revenue: 980000 },
  ],
  recentOrders: [
    { id: 'ORD-2847', customer: 'Emma W.', product: 'Hyaluronic Acid Serum', amount: 3499, status: 'Processing' as const, date: '2026-02-20' },
    { id: 'ORD-2846', customer: 'James L.', product: 'Mineral Sunscreen SPF 50', amount: 3299, status: 'Shipped' as const, date: '2026-02-19' },
    { id: 'ORD-2845', customer: 'Maria G.', product: 'Retinol Night Cream', amount: 5499, status: 'Delivered' as const, date: '2026-02-18' },
    { id: 'ORD-2844', customer: 'Alex K.', product: 'Vitamin C Brightening Mask', amount: 3899, status: 'Delivered' as const, date: '2026-02-17' },
    { id: 'ORD-2843', customer: 'Sophie R.', product: 'Salicylic Acid Spot Treatment', amount: 1699, status: 'Cancelled' as const, date: '2026-02-16' },
  ],
  topProducts: [
    { name: 'Hyaluronic Acid Serum', sales: 128, revenue: 4478700 },
    { name: 'Mineral Sunscreen SPF 50', sales: 94, revenue: 3101100 },
    { name: 'Retinol Night Cream', sales: 67, revenue: 3684300 },
    { name: 'Vitamin C Brightening Mask', sales: 45, revenue: 1754550 },
  ],
};