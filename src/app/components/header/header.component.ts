import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <a routerLink="/" class="flex items-center gap-2 hover:opacity-80 transition">
            <div class="bg-blue-500 rounded-lg p-2">
              <span class="text-xl font-bold">⚡</span>
            </div>
            <span class="text-2xl font-bold hidden sm:inline">ElectroShop</span>
          </a>

          <!-- Navigation -->
          <nav class="hidden md:flex items-center gap-8">
            <a routerLink="/" class="hover:text-blue-400 transition font-medium">
              Shop
            </a>
            <a routerLink="/cart" class="hover:text-blue-400 transition font-medium">
              Cart
            </a>
          </nav>

          <!-- Cart Icon -->
          <a
            routerLink="/cart"
            class="relative flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
          >
            <span class="text-xl">🛒</span>
            <span class="font-semibold hidden sm:inline">{{ cartService.itemCount() }}</span>
            @if (cartService.itemCount() > 0) {
              <span
                class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
              >
                {{ cartService.itemCount() }}
              </span>
            }
          </a>
        </div>
      </div>
    </header>
  `,
  styles: []
})
export class HeaderComponent {
  cartService = inject(CartService);
}
