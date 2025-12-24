import { Injectable, computed, signal } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  specs: Record<string, string>;
  inStock: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products = signal<Product[]>([
    {
      id: 1,
      name: 'iPhone 15 Pro',
      category: 'smartphones',
      brand: 'Apple',
      price: 999,
      rating: 4.8,
      reviews: 324,
      image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop',
      specs: {
        display: '6.1 inch Super Retina XDR',
        processor: 'A17 Pro',
        ram: '8GB',
        storage: '256GB',
        camera: '48MP Main Camera',
        battery: '3274 mAh'
      },
      inStock: true
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      category: 'smartphones',
      brand: 'Samsung',
      price: 1299,
      rating: 4.7,
      reviews: 287,
      image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=400&h=400&fit=crop',
      specs: {
        display: '6.8 inch Dynamic AMOLED',
        processor: 'Snapdragon 8 Gen 3',
        ram: '12GB',
        storage: '512GB',
        camera: '200MP Main Camera',
        battery: '5000 mAh'
      },
      inStock: true
    },
    {
      id: 3,
      name: 'Google Pixel 8 Pro',
      category: 'smartphones',
      brand: 'Google',
      price: 899,
      rating: 4.6,
      reviews: 198,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop',
      specs: {
        display: '6.7 inch QHD+ OLED',
        processor: 'Tensor G3',
        ram: '12GB',
        storage: '256GB',
        camera: '50MP Main Camera',
        battery: '5050 mAh'
      },
      inStock: true
    },
    {
      id: 4,
      name: 'MacBook Pro 16" M3 Max',
      category: 'laptops',
      brand: 'Apple',
      price: 3499,
      rating: 4.9,
      reviews: 412,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
      specs: {
        processor: 'Apple M3 Max',
        ram: '36GB',
        storage: '1TB SSD',
        display: '16 inch Liquid Retina XDR',
        gpu: '40-core GPU',
        battery: 'Up to 22 hours'
      },
      inStock: true
    },
    {
      id: 5,
      name: 'Dell XPS 15',
      category: 'laptops',
      brand: 'Dell',
      price: 1999,
      rating: 4.5,
      reviews: 267,
      image: 'https://images.unsplash.com/photo-1588872657840-218e412ee8e6?w=400&h=400&fit=crop',
      specs: {
        processor: 'Intel Core i9-14900HX',
        ram: '32GB DDR5',
        storage: '1TB SSD',
        display: '15.6 inch FHD+ OLED',
        gpu: 'NVIDIA RTX 4090',
        battery: 'Up to 13 hours'
      },
      inStock: true
    },
    {
      id: 6,
      name: 'Lenovo ThinkPad X1 Carbon',
      category: 'laptops',
      brand: 'Lenovo',
      price: 1599,
      rating: 4.4,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd231fc53f7?w=400&h=400&fit=crop',
      specs: {
        processor: 'Intel Core i7-1365U',
        ram: '16GB',
        storage: '512GB SSD',
        display: '14 inch FHD IPS',
        gpu: 'Integrated Iris Xe',
        battery: 'Up to 15 hours'
      },
      inStock: true
    },
    {
      id: 7,
      name: 'Sony WH-1000XM5 Headphones',
      category: 'headphones',
      brand: 'Sony',
      price: 399,
      rating: 4.8,
      reviews: 512,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      specs: {
        type: 'Over-ear',
        driver: '40mm',
        frequency: '4Hz - 40kHz',
        impedance: '16 Ohm',
        battery: 'Up to 30 hours',
        noise_cancellation: 'Industry-leading ANC'
      },
      inStock: true
    },
    {
      id: 8,
      name: 'Apple AirPods Pro (2nd generation)',
      category: 'headphones',
      brand: 'Apple',
      price: 249,
      rating: 4.7,
      reviews: 789,
      image: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=400&h=400&fit=crop',
      specs: {
        type: 'In-ear',
        driver: 'Custom Apple',
        frequency: '20Hz - 20kHz',
        impedance: 'N/A',
        battery: 'Up to 6 hours',
        noise_cancellation: 'Active Noise Cancellation'
      },
      inStock: true
    },
    {
      id: 9,
      name: 'Bose QuietComfort Ultra Headphones',
      category: 'headphones',
      brand: 'Bose',
      price: 379,
      rating: 4.6,
      reviews: 356,
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
      specs: {
        type: 'Over-ear',
        driver: 'Custom',
        frequency: '20Hz - 20kHz',
        impedance: '32 Ohm',
        battery: 'Up to 24 hours',
        noise_cancellation: 'World-class ANC'
      },
      inStock: true
    },
    {
      id: 10,
      name: 'iPad Pro 12.9" M2',
      category: 'tablets',
      brand: 'Apple',
      price: 1099,
      rating: 4.8,
      reviews: 467,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=400&fit=crop',
      specs: {
        processor: 'Apple M2',
        ram: '8GB',
        storage: '256GB',
        display: '12.9 inch Liquid Retina XDR',
        battery: 'Up to 10 hours',
        resolution: '2732 x 2048'
      },
      inStock: true
    },
    {
      id: 11,
      name: 'Samsung Galaxy Tab S9 Ultra',
      category: 'tablets',
      brand: 'Samsung',
      price: 1199,
      rating: 4.7,
      reviews: 298,
      image: 'https://images.unsplash.com/photo-1526374965328-7f5ae4e8b08f?w=400&h=400&fit=crop',
      specs: {
        processor: 'Snapdragon 8 Gen 2',
        ram: '12GB',
        storage: '512GB',
        display: '14.6 inch Dynamic AMOLED',
        battery: 'Up to 16 hours',
        resolution: '2960 x 1848'
      },
      inStock: true
    },
    {
      id: 12,
      name: 'Microsoft Surface Go 3',
      category: 'tablets',
      brand: 'Microsoft',
      price: 399,
      rating: 4.3,
      reviews: 176,
      image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=400&fit=crop',
      specs: {
        processor: 'Intel Pentium Gold 6500Y',
        ram: '4GB',
        storage: '64GB',
        display: '10.5 inch PixelSense',
        battery: 'Up to 10 hours',
        resolution: '1920 x 1280'
      },
      inStock: true
    }
  ]);

  // Filter signals
  private searchTerm = signal<string>('');
  private selectedCategory = signal<string>('');
  private selectedBrand = signal<string>('');
  private minPrice = signal<number>(0);
  private maxPrice = signal<number>(5000);

  // Computed signals
  readonly allProducts = this.products.asReadonly();
  readonly filteredProducts = computed(() => {
    let result = this.products();
    const search = this.searchTerm().toLowerCase();
    const category = this.selectedCategory();
    const brand = this.selectedBrand();
    const min = this.minPrice();
    const max = this.maxPrice();

    return result.filter(product => {
      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.brand.toLowerCase().includes(search);
      const matchesCategory = !category || product.category === category;
      const matchesBrand = !brand || product.brand === brand;
      const matchesPrice = product.price >= min && product.price <= max;

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });
  });

  readonly categories = computed(() => {
    const cats = new Set(this.products().map(p => p.category));
    return Array.from(cats).sort();
  });

  readonly brands = computed(() => {
    const brandSet = new Set(this.products().map(p => p.brand));
    return Array.from(brandSet).sort();
  });

  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  setSelectedCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  setSelectedBrand(brand: string): void {
    this.selectedBrand.set(brand);
  }

  setPriceRange(min: number, max: number): void {
    this.minPrice.set(min);
    this.maxPrice.set(max);
  }

  getProductById(id: number): Product | undefined {
    return this.products().find(p => p.id === id);
  }

  resetFilters(): void {
    this.searchTerm.set('');
    this.selectedCategory.set('');
    this.selectedBrand.set('');
    this.minPrice.set(0);
    this.maxPrice.set(5000);
  }
}
