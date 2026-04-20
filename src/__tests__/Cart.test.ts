import { Cart } from '../Cart';
import { Product } from '../types';

describe('Cart', () => {
  let cart: Cart;
  const uniqueProduct: Product = {
    id: '1',
    name: 'Unique Book',
    price: 10,
    type: 'unique',
  };
  const countableProduct: Product = {
    id: '2',
    name: 'Smartphone',
    price: 500,
    type: 'countable',
  };

  beforeEach(() => {
    cart = new Cart();
  });

  test('addItem: adds unique product only once', () => {
    cart.addItem(uniqueProduct);
    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItems()[0].quantity).toBe(1);
    cart.addItem(uniqueProduct);
    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItems()[0].quantity).toBe(1);
  });

  test('addItem: adds countable product with quantity', () => {
    cart.addItem(countableProduct);
    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItems()[0].quantity).toBe(1);
    cart.addItem(countableProduct, 2);
    expect(cart.getItems()[0].quantity).toBe(3);
  });

  test('removeItem: removes product by id', () => {
    cart.addItem(uniqueProduct);
    cart.addItem(countableProduct);
    expect(cart.getItems()).toHaveLength(2);
    cart.removeItem(uniqueProduct.id);
    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItems()[0].product.id).toBe(countableProduct.id);
  });

  test('updateQuantity: for countable product increases and decreases correctly', () => {
    cart.addItem(countableProduct, 2);
    cart.updateQuantity(countableProduct.id, 1);
    expect(cart.getItems()[0].quantity).toBe(3);
    cart.updateQuantity(countableProduct.id, -1);
    expect(cart.getItems()[0].quantity).toBe(2);
    cart.updateQuantity(countableProduct.id, -2);
    expect(cart.getItems()).toHaveLength(0);
  });

  test('updateQuantity: for unique product removes when delta negative', () => {
    cart.addItem(uniqueProduct);
    cart.updateQuantity(uniqueProduct.id, -1);
    expect(cart.getItems()).toHaveLength(0);
  });

  test('updateQuantity: for unique product does nothing on positive delta', () => {
    cart.addItem(uniqueProduct);
    cart.updateQuantity(uniqueProduct.id, 1);
    expect(cart.getItems()[0].quantity).toBe(1);
  });

  test('updateQuantity: does nothing if product not found', () => {
    cart.updateQuantity('nonexistent', 1);
    expect(cart.getItems()).toHaveLength(0);
  });

  test('incrementQuantity: calls updateQuantity with +1', () => {
    cart.addItem(countableProduct);
    cart.incrementQuantity(countableProduct.id);
    expect(cart.getItems()[0].quantity).toBe(2);
  });

  test('decrementQuantity: calls updateQuantity with -1', () => {
    cart.addItem(countableProduct, 3);
    cart.decrementQuantity(countableProduct.id);
    expect(cart.getItems()[0].quantity).toBe(2);
  });

  test('getTotal: calculates sum correctly', () => {
    cart.addItem(uniqueProduct);
    cart.addItem(countableProduct, 2);
    expect(cart.getTotal()).toBe(1010);
    cart.addItem(countableProduct, 1);
    expect(cart.getTotal()).toBe(1510);
  });

  test('clear: removes all items', () => {
    cart.addItem(uniqueProduct);
    cart.addItem(countableProduct);
    cart.clear();
    expect(cart.getItems()).toHaveLength(0);
    expect(cart.getTotal()).toBe(0);
  });

  test('getItems: returns a copy of items', () => {
    cart.addItem(uniqueProduct);
    const items = cart.getItems();
    items.pop();
    expect(cart.getItems()).toHaveLength(1);
  });
});
