export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  images?: string[];
  category: string;
  age: string;
  isNew?: boolean;
  inStock: boolean;
  discount?: number;
  description?: string;
  variants?: {
    sizes?: string[];
    colors?: string[];
  };
}

export interface CartItem {
  id: string; // unique cart item id (product id + variant combination)
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  color: string;
  image: string;
}
