import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  productService = inject(ProductService);
  cartService = inject(CartService);

  minPrice = signal(0);
  maxPrice = signal(5000);
  selectedCategory = signal('');
  selectedBrand = signal('');

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.productService.setSearchTerm(value);
  }

  onBrandChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedBrand.set(value);
    this.productService.setSelectedBrand(value);
  }

  onMinPriceChange(event: Event): void {
    const value = parseInt((event.target as HTMLInputElement).value, 10);
    this.minPrice.set(value);
    this.productService.setPriceRange(value, this.maxPrice());
  }

  onMaxPriceChange(event: Event): void {
    const value = parseInt((event.target as HTMLInputElement).value, 10);
    this.maxPrice.set(value);
    this.productService.setPriceRange(this.minPrice(), value);
  }

  addToCart(product: any): void {
    this.cartService.addToCart(product, 1);
  }

  resetFilters(): void {
    this.minPrice.set(0);
    this.maxPrice.set(5000);
    this.selectedCategory.set('');
    this.selectedBrand.set('');
    this.productService.resetFilters();
  }
}
