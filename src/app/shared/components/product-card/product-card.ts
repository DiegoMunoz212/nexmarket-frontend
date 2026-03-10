import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="product-card">
      <a [routerLink]="['/products', product.id]" class="card-image-link">
        <div class="card-image">
          <img [src]="getImage()" [alt]="product.name" (error)="onImageError($event)" />
          <div class="card-badges">
            <span class="badge-featured" *ngIf="product.is_featured">⭐ Destacado</span>
            <span class="badge-discount" *ngIf="product.discount_price">-{{ getDiscount() }}%</span>
          </div>
        </div>
      </a>
      <div class="card-body">
        <p class="card-category">{{ product.category?.name || 'Sin categoría' }}</p>
        <a [routerLink]="['/products', product.id]" class="card-title">{{ product.name }}</a>
        <div class="card-price">
          <span class="price-current">{{ getPrice() | number:'1.0-0' }}</span>
          <span class="price-original" *ngIf="product.discount_price">{{ toNumber(product.price) | number:'1.0-0' }}</span>
        </div>
        <div class="card-footer">
          <span class="card-stock" [class.low-stock]="product.stock < 5">
            {{ product.stock > 0 ? (product.stock < 5 ? '⚠️ Últimas ' + product.stock : '✅ En stock') : '❌ Agotado' }}
          </span>
          <button class="btn-add-cart" (click)="onAddToCart()" [disabled]="product.stock === 0">
            🛒 Agregar
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: #16213e;
      border-radius: 16px;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
      border: 1px solid rgba(255,255,255,0.05);
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(0,0,0,0.3);
    }
    .card-image-link { text-decoration: none; }
    .card-image {
      position: relative;
      height: 200px;
      background: #0f3460;
      overflow: hidden;
    }
    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }
    .product-card:hover .card-image img { transform: scale(1.05); }
    .card-badges {
      position: absolute;
      top: 10px;
      left: 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .badge-featured, .badge-discount {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 8px;
      border-radius: 20px;
    }
    .badge-featured { background: #f0a500; color: #1a1a2e; }
    .badge-discount { background: #e94560; color: white; }
    .card-body {
      padding: 16px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .card-category {
      font-size: 11px;
      color: #e94560;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 6px;
    }
    .card-title {
      font-size: 15px;
      font-weight: 600;
      color: white;
      text-decoration: none;
      line-height: 1.4;
      margin-bottom: 12px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .card-title:hover { color: #e94560; }
    .card-price {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      margin-top: auto;
    }
    .price-current {
      font-size: 20px;
      font-weight: 800;
      color: #e94560;
    }
    .price-original {
      font-size: 14px;
      color: #8892b0;
      text-decoration: line-through;
    }
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .card-stock {
      font-size: 12px;
      color: #8892b0;
    }
    .low-stock { color: #f0a500; }
    .btn-add-cart {
      background: #e94560;
      color: white;
      border: none;
      padding: 8px 14px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      white-space: nowrap;
    }
    .btn-add-cart:hover { background: #c73652; transform: scale(1.05); }
    .btn-add-cart:disabled { background: #444; cursor: not-allowed; transform: none; }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<Product>();

  toNumber(val: any): number {
    return parseFloat(val) || 0;
  }

  getPrice(): number {
    return this.product.discount_price
      ? this.toNumber(this.product.discount_price)
      : this.toNumber(this.product.price);
  }

  getDiscount(): number {
    if (!this.product.discount_price) return 0;
    return Math.round((1 - this.toNumber(this.product.discount_price) / this.toNumber(this.product.price)) * 100);
  }

  getImage(): string {
    if (this.product.images && this.product.images.length > 0) {
      return this.product.images.find(i => i.is_primary)?.image_url || this.product.images[0].image_url;
    }
    return 'https://placehold.co/400x300/0f3460/white?text=Producto';
  }

  onAddToCart(): void {
    this.addToCart.emit(this.product);
  }

  onImageError(event: any): void {
    event.target.src = 'https://placehold.co/400x300/0f3460/white?text=Producto';
  }
}
