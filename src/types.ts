export type ProductType = 'unique' | 'countable';

export interface Product {
  id: string;
  name: string;
  price: number;
  type: ProductType;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
