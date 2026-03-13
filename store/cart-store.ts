import { create } from "zustand";

export interface CartItem {
  id: string;
  name: string;
  nameKh: string;
  price: number;
  originalPrice: number;
  quantity: number;
  image: string;
  weight: string;
  seller: string;
}

interface CartState {
  items: CartItem[];
  isLoading: boolean;
  isCheckingOut: boolean;
  couponCode: string;
  couponDiscount: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  incrementQuantity: (id: string) => void;
  decrementQuantity: (id: string) => void;
  clearCart: () => void;
  setLoading: (loading: boolean) => void;
  setCheckingOut: (checking: boolean) => void;
  setCouponCode: (code: string) => void;
  applyCoupon: () => void;
  getSubtotal: () => number;
  getShipping: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

const SAMPLE_ITEMS: CartItem[] = [
  {
    id: "1",
    name: "Ginger Rice, 50KG",
    nameKh: "អង្ករខ្ញី",
    price: 200.99,
    originalPrice: 250.0,
    quantity: 1,
    image: "/globe.svg",
    weight: "50KG",
    seller: "SamkiDGMarket",
  },
  {
    id: "2",
    name: "Ginger Rice, 50KG",
    nameKh: "អង្ករខ្ញី",
    price: 84.99,
    originalPrice: 120.0,
    quantity: 1,
    image: "/globe.svg",
    weight: "50KG",
    seller: "SamkiDGMarket",
  },
  {
    id: "3",
    name: "Ginger Rice, 50KG",
    nameKh: "អង្ករខ្ញី",
    price: 250.39,
    originalPrice: 300.0,
    quantity: 1,
    image: "/globe.svg",
    weight: "50KG",
    seller: "SamkiDGMarket",
  },
  {
    id: "4",
    name: "Ginger Rice, 50KG",
    nameKh: "អង្ករខ្ញី",
    price: 356.99,
    originalPrice: 400.0,
    quantity: 1,
    image: "/globe.svg",
    weight: "50KG",
    seller: "SamkiDGMarket",
  },
];

export const useCartStore = create<CartState>((set, get) => ({
  items: SAMPLE_ITEMS,
  isLoading: true,
  isCheckingOut: false,
  couponCode: "",
  couponDiscount: 0,

  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, item] };
    }),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),

  updateQuantity: (id, quantity) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
      ),
    })),

  incrementQuantity: (id) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, quantity: Math.min(99, i.quantity + 1) } : i
      ),
    })),

  decrementQuantity: (id) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id && i.quantity > 1
          ? { ...i, quantity: i.quantity - 1 }
          : i
      ),
    })),

  clearCart: () => set({ items: [] }),

  setLoading: (loading) => set({ isLoading: loading }),

  setCheckingOut: (checking) => set({ isCheckingOut: checking }),

  setCouponCode: (code) => set({ couponCode: code }),

  applyCoupon: () => {
    const code = get().couponCode.toUpperCase();
    if (code === "SAMKI10") {
      set({ couponDiscount: 10 });
    } else if (code === "SAMKI20") {
      set({ couponDiscount: 20 });
    } else {
      set({ couponDiscount: 0 });
    }
  },

  getSubtotal: () => {
    return get().items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  },

  getShipping: () => {
    const subtotal = get().getSubtotal();
    if (subtotal === 0) return 0;
    return subtotal > 500 ? 0 : 15.99;
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const shipping = get().getShipping();
    const discount = get().couponDiscount;
    const discountAmount = (subtotal * discount) / 100;
    return subtotal - discountAmount + shipping;
  },

  getItemCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));
