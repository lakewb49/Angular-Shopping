import { Injectable, computed, effect, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private document = inject(DOCUMENT);
  private readonly STORAGE_KEY = 'electronics-shop-cart';

  private cartItems = signal<CartItem[]>(this.loadCartFromStorage());

  // Computed signals
  readonly items = this.cartItems.asReadonly();

  readonly itemCount = computed(() => {
    return this.cartItems().reduce((count, item) => count + item.quantity, 0);
  });

  readonly cartTotal = computed(() => {
    return this.cartItems().reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  });

  readonly isEmpty = computed(() => this.cartItems().length === 0);

  constructor() {
    // Auto-save to localStorage whenever cart changes
    effect(() => {
      this.saveCartToStorage(this.cartItems());
    });
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = this.cartItems();
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      // Update quantity if product already in cart
      this.cartItems.update(items =>
        items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      // Add new item
      this.cartItems.update(items => [...items, { product, quantity }]);
    }
  }

  removeFromCart(productId: number): void {
    this.cartItems.update(items => items.filter(item => item.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this.cartItems.update(items =>
      items.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  private loadCartFromStorage(): CartItem[] {
    if (typeof window === 'undefined') {
      return [];
    }

    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (!stored) return [];
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }

  private saveCartToStorage(items: CartItem[]): void {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch {
      console.error('Failed to save cart to localStorage');
    }
  }
}
