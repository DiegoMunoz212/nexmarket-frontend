import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart';
import { OrderService } from '../../../core/services/order';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>🛒 Mi Carrito</h1>
        <span class="item-count">{{ cartService.count() }} productos</span>
      </div>

      <!-- Carrito vacío -->
      <div class="empty-cart" *ngIf="cartService.count() === 0">
        <span class="empty-icon">🛒</span>
        <h2>Tu carrito está vacío</h2>
        <p>Agrega productos para comenzar tu compra</p>
        <a routerLink="/products" class="btn-shop">Ver productos</a>
      </div>

      <!-- Carrito con items -->
      <div class="cart-layout" *ngIf="cartService.count() > 0">
        <div class="cart-items">
          <div class="cart-item" *ngFor="let item of cartService.items()">
            <div class="item-image">
              <img
                [src]="getImage(item.product)"
                [alt]="item.product.name"
                (error)="onImageError($event)"
              />
            </div>
            <div class="item-details">
              <a [routerLink]="['/products', item.product.id]" class="item-name">
                {{ item.product.name }}
              </a>
              <p class="item-category">{{ item.product.category?.name || 'Sin categoría' }}</p>
              <p class="item-price">
                \${{ (item.product.discount_price ?? item.product.price) | number:'1.0-0' }}
                <span class="item-price-old" *ngIf="item.product.discount_price">
                  \${{ item.product.price | number:'1.0-0' }}
                </span>
              </p>
            </div>
            <div class="item-quantity">
              <button (click)="cartService.updateQuantity(item.product.id, item.quantity - 1)">−</button>
              <span>{{ item.quantity }}</span>
              <button (click)="cartService.updateQuantity(item.product.id, item.quantity + 1)"
                [disabled]="item.quantity >= item.product.stock">+</button>
            </div>
            <div class="item-subtotal">
              \${{ ((item.product.discount_price ?? item.product.price) * item.quantity) | number:'1.0-0' }}
            </div>
            <button class="btn-remove" (click)="cartService.removeItem(item.product.id)">🗑️</button>
          </div>
        </div>

        <!-- Resumen -->
        <div class="cart-summary">
          <h2>Resumen del pedido</h2>

          <!-- Descuento -->
          <div class="discount-section">
            <p>¿Tienes un cupón?</p>
            <div class="discount-input">
              <input
                type="text"
                [(ngModel)]="discountCode"
                placeholder="Código de descuento"
                class="coupon-input"
                [disabled]="discountApplied"
              />
              <button
                class="btn-apply"
                (click)="applyDiscount()"
                [disabled]="discountApplied || !discountCode || applyingDiscount"
              >
                {{ discountApplied ? '✅' : 'Aplicar' }}
              </button>
            </div>
            <div class="discount-success" *ngIf="discountApplied">
              ✅ Código aplicado: -\${{ discountAmount | number:'1.0-0' }}
            </div>
            <div class="discount-error" *ngIf="discountError">
              ⚠️ {{ discountError }}
            </div>
          </div>

          <div class="summary-lines">
            <div class="summary-line">
              <span>Subtotal</span>
              <span>\${{ cartService.total() | number:'1.0-0' }}</span>
            </div>
            <div class="summary-line" *ngIf="discountApplied">
              <span>Descuento</span>
              <span class="discount-value">-\${{ discountAmount | number:'1.0-0' }}</span>
            </div>
            <div class="summary-line">
              <span>Envío</span>
              <span class="free-shipping">{{ cartService.total() > 50 ? 'GRATIS' : '\$9.99' }}</span>
            </div>
            <div class="summary-total">
              <span>Total</span>
              <span>\${{ getFinalTotal() | number:'1.0-0' }}</span>
            </div>
          </div>

          <a routerLink="/checkout" class="btn-checkout">
            ⚡ Proceder al pago
          </a>

          <a routerLink="/products" class="btn-continue">
            ← Seguir comprando
          </a>

          <div class="summary-guarantees">
            <span>🔒 Pago seguro</span>
            <span>🚚 Envío rápido</span>
            <span>↩️ Devoluciones</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page {
      max-width: 1400px;
      margin: 0 auto;
      padding: 40px 24px;
    }
    .page-header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 40px;
    }
    .page-header h1 { font-size: 32px; font-weight: 900; color: white; }
    .item-count {
      background: #e94560;
      color: white;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 700;
    }
    .empty-cart {
      text-align: center;
      padding: 100px 24px;
      color: #8892b0;
    }
    .empty-icon { font-size: 80px; display: block; margin-bottom: 20px; }
    .empty-cart h2 { font-size: 26px; color: white; margin-bottom: 10px; }
    .empty-cart p { font-size: 16px; margin-bottom: 28px; }
    .btn-shop {
      display: inline-block;
      padding: 14px 36px;
      background: #e94560;
      color: white;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 700;
      font-size: 16px;
      transition: all 0.2s;
    }
    .btn-shop:hover { background: #c73652; }
    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 32px;
      align-items: start;
    }
    .cart-items { display: flex; flex-direction: column; gap: 16px; }
    .cart-item {
      background: #16213e;
      border-radius: 20px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 20px;
      border: 1px solid rgba(255,255,255,0.05);
      transition: border-color 0.2s;
    }
    .cart-item:hover { border-color: rgba(233,69,96,0.3); }
    .item-image {
      width: 90px;
      height: 90px;
      border-radius: 12px;
      overflow: hidden;
      flex-shrink: 0;
      background: #0f3460;
    }
    .item-image img { width: 100%; height: 100%; object-fit: cover; }
    .item-details { flex: 1; min-width: 0; }
    .item-name {
      display: block;
      color: white;
      font-size: 15px;
      font-weight: 600;
      text-decoration: none;
      margin-bottom: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .item-name:hover { color: #e94560; }
    .item-category { color: #8892b0; font-size: 13px; margin-bottom: 8px; }
    .item-price { color: #e94560; font-size: 18px; font-weight: 800; }
    .item-price-old {
      color: #8892b0;
      font-size: 13px;
      text-decoration: line-through;
      margin-left: 8px;
    }
    .item-quantity {
      display: flex;
      align-items: center;
      gap: 0;
      background: #1a1a2e;
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,0.1);
    }
    .item-quantity button {
      background: none;
      border: none;
      color: white;
      width: 36px;
      height: 36px;
      font-size: 18px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .item-quantity button:hover:not(:disabled) { background: rgba(233,69,96,0.2); }
    .item-quantity button:disabled { opacity: 0.3; cursor: not-allowed; }
    .item-quantity span {
      color: white;
      font-size: 15px;
      font-weight: 700;
      width: 36px;
      text-align: center;
    }
    .item-subtotal {
      color: white;
      font-size: 18px;
      font-weight: 800;
      min-width: 80px;
      text-align: right;
    }
    .btn-remove {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      opacity: 0.5;
      transition: opacity 0.2s;
      padding: 4px;
    }
    .btn-remove:hover { opacity: 1; }
    .cart-summary {
      background: #16213e;
      border-radius: 24px;
      padding: 28px;
      border: 1px solid rgba(255,255,255,0.05);
      position: sticky;
      top: 160px;
    }
    .cart-summary h2 { color: white; font-size: 20px; font-weight: 800; margin-bottom: 24px; }
    .discount-section { margin-bottom: 24px; }
    .discount-section p { color: #8892b0; font-size: 13px; margin-bottom: 8px; }
    .discount-input { display: flex; gap: 8px; }
    .coupon-input {
      flex: 1;
      padding: 10px 14px;
      background: #1a1a2e;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px;
      color: white;
      font-size: 14px;
      outline: none;
    }
    .coupon-input:focus { border-color: #e94560; }
    .coupon-input::placeholder { color: #4a5568; }
    .btn-apply {
      padding: 10px 16px;
      background: #e94560;
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      white-space: nowrap;
    }
    .btn-apply:hover:not(:disabled) { background: #c73652; }
    .btn-apply:disabled { opacity: 0.6; cursor: not-allowed; }
    .discount-success { color: #10b981; font-size: 13px; margin-top: 8px; }
    .discount-error { color: #e94560; font-size: 13px; margin-top: 8px; }
    .summary-lines { margin-bottom: 24px; }
    .summary-line {
      display: flex;
      justify-content: space-between;
      color: #8892b0;
      font-size: 14px;
      padding: 10px 0;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .discount-value { color: #10b981; font-weight: 700; }
    .free-shipping { color: #10b981; font-weight: 700; }
    .summary-total {
      display: flex;
      justify-content: space-between;
      color: white;
      font-size: 20px;
      font-weight: 900;
      padding: 16px 0 0;
    }
    .btn-checkout {
      display: block;
      width: 100%;
      padding: 16px;
      background: #e94560;
      color: white;
      border-radius: 14px;
      text-decoration: none;
      font-size: 17px;
      font-weight: 700;
      text-align: center;
      transition: all 0.2s;
      margin-bottom: 12px;
    }
    .btn-checkout:hover { background: #c73652; transform: translateY(-1px); }
    .btn-continue {
      display: block;
      width: 100%;
      padding: 14px;
      background: transparent;
      color: #8892b0;
      border-radius: 14px;
      text-decoration: none;
      font-size: 15px;
      font-weight: 600;
      text-align: center;
      transition: all 0.2s;
      border: 1px solid rgba(255,255,255,0.1);
      margin-bottom: 20px;
      box-sizing: border-box;
    }
    .btn-continue:hover { color: white; border-color: rgba(255,255,255,0.3); }
    .summary-guarantees {
      display: flex;
      justify-content: space-around;
      color: #8892b0;
      font-size: 12px;
      padding-top: 16px;
      border-top: 1px solid rgba(255,255,255,0.05);
    }
    @media (max-width: 768px) {
      .cart-layout { grid-template-columns: 1fr; }
      .cart-summary { position: static; }
      .cart-item { flex-wrap: wrap; }
    }
  `]
})
export class CartComponent {
  discountCode = '';
  discountApplied = false;
  discountAmount = 0;
  discountError = '';
  applyingDiscount = false;

  constructor(
    public cartService: CartService,
    private orderService: OrderService
  ) {}

  getImage(product: any): string {
    if (product.images && product.images.length > 0) {
      return product.images.find((i: any) => i.is_primary)?.image_url || product.images[0].image_url;
    }
    return `https://placehold.co/200x200/0f3460/white?text=${encodeURIComponent(product.name)}`;
  }

  onImageError(event: any): void {
    event.target.src = 'https://placehold.co/200x200/0f3460/white?text=Producto';
  }

  applyDiscount(): void {
    if (!this.discountCode) return;
    this.applyingDiscount = true;
    this.discountError = '';

    this.orderService.validateDiscount(this.discountCode, this.cartService.total()).subscribe({
      next: (res) => {
        this.discountApplied  = true;
        this.discountAmount   = res.discount_amount;
        this.applyingDiscount = false;
      },
      error: (err) => {
        this.discountError    = err.error?.message || 'Código inválido o expirado';
        this.applyingDiscount = false;
      }
    });
  }

  getFinalTotal(): number {
    const shipping = this.cartService.total() > 50 ? 0 : 9.99;
    return this.cartService.total() - this.discountAmount + shipping;
  }
}