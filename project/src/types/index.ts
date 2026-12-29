export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  subcategory: string;
  unit: string;
  weight: string;
  brand: string;
  inStock: boolean;
  discount?: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  storeName?: string;
  storeAddress?: string;
  deliveryTime?: string;
  sellerName?: string;
  nutritionalInfo?: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  subcategories: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  addresses: Address[];
  created_at: string;
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  address: string;
  landmark?: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  deliveryFee: number;
  discount: number;
  finalAmount: number;
  status: 'placed' | 'confirmed' | 'packed' | 'out_for_delivery' | 'delivered' | 'cancelled';
  deliveryAddress: Address;
  estimatedDelivery: string;
  actualDelivery?: string;
  paymentMethod: 'cod' | 'online';
  created_at: string;
}

export interface DeliverySlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
  fee: number;
}
