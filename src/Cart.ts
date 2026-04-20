import { Product, CartItem } from './types';

export class Cart {
  private items: CartItem[] = [];

  addItem(product: Product, quantity: number = 1): void {
    if (product.type === 'unique') {
      const existing = this.items.find(item => item.product.id === product.id);
      if (!existing) {
        this.items.push({ product, quantity: 1 });
      }
    } else {
      const existing = this.items.find(item => item.product.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        this.items.push({ product, quantity });
      }
    }
  }

  removeItem(productId: string): void {
    this.items = this.items.filter(item => item.product.id !== productId);
  }

  updateQuantity(productId: string, delta: number): void {
    const item = this.items.find(item => item.product.id === productId);
    if (!item) return;

    if (item.product.type === 'unique') {
      if (delta < 0) {
        this.removeItem(productId);
      }
      return;
    }

    const newQuantity = item.quantity + delta;
    if (newQuantity <= 0) {
      this.removeItem(productId);
    } else {
      item.quantity = newQuantity;
    }
  }

  incrementQuantity(productId: string): void {
    this.updateQuantity(productId, 1);
  }

  decrementQuantity(productId: string): void {
    this.updateQuantity(productId, -1);
  }

  getItems(): CartItem[] {
    return [...this.items];
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  clear(): void {
    this.items = [];
  }
}
