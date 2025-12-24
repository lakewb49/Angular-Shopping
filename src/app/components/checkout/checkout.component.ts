import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

interface CheckoutForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

interface ShippingMethod {
  id: string;
  name: string;
  price: number;
  days: string;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  cartService = inject(CartService);

  currentStep = signal<'shipping' | 'payment' | 'confirmation'>(
    'shipping'
  );
  isProcessing = signal(false);
  orderNumber = signal<string>('');

  form = signal<CheckoutForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  selectedShipping = signal('standard');

  shippingMethods: ShippingMethod[] = [
    { id: 'standard', name: 'Standard Shipping', price: 0, days: '5-7' },
    { id: 'express', name: 'Express Shipping', price: 15, days: '2-3' },
    { id: 'overnight', name: 'Overnight Shipping', price: 50, days: '1' }
  ];

  getTax(): number {
    return this.cartService.cartTotal() * 0.1;
  }

  getShippingMethodDisplay(): string {
    const id = this.selectedShipping();
    for (const method of this.shippingMethods) {
      if (method.id === id) {
        return `${method.name} (${method.days} days)`;
      }
    }
    return 'Standard Shipping (5-7 days)';
  }

  getShippingCost(): number {
    const id = this.selectedShipping();
    for (const method of this.shippingMethods) {
      if (method.id === id) {
        return method.price;
      }
    }
    return 0;
  }

  getTotal(): number {
    return this.cartService.cartTotal() + this.getTax() + this.getShippingCost();
  }

  isShippingValid(): boolean {
    const f = this.form();
    return !!(
      f.firstName.trim() &&
      f.lastName.trim() &&
      f.email.trim() &&
      f.phone.trim() &&
      f.address.trim() &&
      f.city.trim() &&
      f.state.trim() &&
      f.zipCode.trim()
    );
  }

  isPaymentValid(): boolean {
    const f = this.form();
    return !!(
      f.cardNumber.replace(/\s/g, '').length === 16 &&
      f.expiryDate.length === 5 &&
      f.cvv.length === 3
    );
  }

  updateFormField(field: keyof CheckoutForm, event: Event | string): void {
    let value: string;
    
    if (typeof event === 'string') {
      value = event;
    } else {
      value = (event.target as HTMLInputElement).value;
    }
    
    this.form.update(current => ({
      ...current,
      [field]: value
    }));
  }

  proceedToPayment(): void {
    if (this.isShippingValid()) {
      this.currentStep.set('payment');
    }
  }

  processPayment(): void {
    if (!this.isPaymentValid()) {
      alert('Please enter valid payment information');
      return;
    }

    this.isProcessing.set(true);

    // Simulate payment processing
    setTimeout(() => {
      // Generate order number
      const orderNum = 'ORD-' + Date.now().toString().slice(-8);
      this.orderNumber.set(orderNum);

      // Clear cart
      this.cartService.clearCart();

      // Move to confirmation
      this.currentStep.set('confirmation');
      this.isProcessing.set(false);
    }, 2000);
  }

  backToCart(): void {
    window.history.back();
  }

  continueShopping(): void {
    // This will be handled by routing
  }

  maskCardNumber(value: string): string {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length > 4) {
      return '*'.repeat(cleaned.length - 4) + cleaned.slice(-4);
    }
    return cleaned;
  }

  formatCardNumber(value: string): string {
    const cleaned = value.replace(/\D/g, '');
    const chunks = cleaned.match(/.{1,4}/g) || [];
    return chunks.join(' ').slice(0, 19);
  }

  formatExpiryDate(value: string): string {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  }

  onCardNumberChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    const formatted = this.formatCardNumber(value);
    this.updateFormField('cardNumber', formatted);
  }

  onExpiryDateChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    const formatted = this.formatExpiryDate(value);
    this.updateFormField('expiryDate', formatted);
  }

  onCVVChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    const cleaned = value.replace(/\D/g, '').slice(0, 3);
    this.updateFormField('cvv', cleaned);
  }
}
