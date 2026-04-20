import { Cart } from './Cart';
import { Product } from './types';
import './styles.css';

const cart = new Cart();

const products: Product[] = [
  { id: 'book1', name: 'Электронная книга "TypeScript Guide"', price: 15.99, type: 'unique' },
  { id: 'movie1', name: 'Фильм "Начало"', price: 9.99, type: 'unique' },
  { id: 'phone1', name: 'Смартфон X', price: 599.99, type: 'countable' },
  { id: 'laptop1', name: 'Ноутбук Pro', price: 1299.99, type: 'countable' },
];

function createStructure() {
  if (document.getElementById('products-list')) return;

  const body = document.body;
  body.innerHTML = `
    <h1>Список покупок</h1>
    <div class="container">
      <div class="products">
        <h2>Товары</h2>
        <div id="products-list"></div>
      </div>
      <div class="cart">
        <h2>Корзина</h2>
        <div id="cart-items"></div>
        <div id="cart-total" class="total"></div>
      </div>
    </div>
  `;
}

function renderProducts(): void {
  const container = document.getElementById('products-list');
  if (!container) return;
  container.innerHTML = '';
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <span>${product.name} - $${product.price}</span>
      <button data-id="${product.id}" class="add-btn">Добавить</button>
    `;
    container.appendChild(div);
  });

  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.currentTarget as HTMLElement).getAttribute('data-id');
      const product = products.find(p => p.id === id);
      if (product) {
        cart.addItem(product);
        renderCart();
      }
    });
  });
}

function renderCart(): void {
  const container = document.getElementById('cart-items');
  const totalContainer = document.getElementById('cart-total');
  if (!container || !totalContainer) return;

  const items = cart.getItems();
  if (items.length === 0) {
    container.innerHTML = '<p>Корзина пуста</p>';
    totalContainer.innerHTML = 'Итого: $0.00';
    return;
  }

  container.innerHTML = '';
  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    const isCountable = item.product.type === 'countable';
    div.innerHTML = `
      <span>${item.product.name} - $${item.product.price} x ${item.quantity}</span>
      <div>
        ${isCountable ? `<button data-id="${item.product.id}" class="decr-btn">-</button>
                         <span class="quantity">${item.quantity}</span>
                         <button data-id="${item.product.id}" class="incr-btn">+</button>` : ''}
        <button data-id="${item.product.id}" class="remove-btn">Удалить</button>
      </div>
    `;
    container.appendChild(div);
  });

  document.querySelectorAll('.incr-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.currentTarget as HTMLElement).getAttribute('data-id');
      if (id) {
        cart.incrementQuantity(id);
        renderCart();
      }
    });
  });

  document.querySelectorAll('.decr-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.currentTarget as HTMLElement).getAttribute('data-id');
      if (id) {
        cart.decrementQuantity(id);
        renderCart();
      }
    });
  });

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.currentTarget as HTMLElement).getAttribute('data-id');
      if (id) {
        cart.removeItem(id);
        renderCart();
      }
    });
  });

  totalContainer.innerHTML = `Итого: $${cart.getTotal().toFixed(2)}`;
}

document.addEventListener('DOMContentLoaded', () => {
  createStructure();
  renderProducts();
  renderCart();
});
