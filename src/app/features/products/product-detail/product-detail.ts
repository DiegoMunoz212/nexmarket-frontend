import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product';
import { CartService } from '../../../core/services/cart';
import { Product } from '../../../core/models/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <div class="loading-page" *ngIf="loading">
      <div class="spinner"></div>
    </div>

    <div class="page" *ngIf="!loading && product">
      <div class="breadcrumb">
        <a routerLink="/">Inicio</a>
        <span>›</span>
        <a routerLink="/products">Productos</a>
        <span>›</span>
        <span>{{ product.name }}</span>
      </div>

      <div class="product-layout">
        <div class="product-gallery">
          <div class="main-image">
            <img [src]="getImage()" [alt]="product.name" (error)="onImageError($event)" />
            <div class="image-badges">
              <span class="badge-featured" *ngIf="product.is_featured">⭐ Destacado</span>
              <span class="badge-discount" *ngIf="product.discount_price">
                -{{ getDiscount() }}%
              </span>
            </div>
          </div>
        </div>

        <div class="product-info">
          <p class="product-category">{{ product.category?.name || 'Sin categoría' }}</p>
          <h1 class="product-title">{{ product.name }}</h1>

          <div class="product-meta">
            <span class="meta-item">👁️ {{ product.views }} vistas</span>
            <span class="meta-item">📦 SKU: {{ product.sku }}</span>
            <span class="meta-stock"
              [class.low]="product.stock < 5"
              [class.out]="product.stock === 0">
              {{ product.stock === 0
                ? '❌ Agotado'
                : product.stock < 5
                  ? '⚠️ Solo ' + product.stock + ' disponibles'
                  : '✅ En stock (' + product.stock + ')' }}
            </span>
          </div>

          <div class="product-price">
            <span class="price-main">\${{ getPrice() | number:'1.0-0' }}</span>
            <span class="price-old" *ngIf="product.discount_price">
              \${{ toNumber(product.price) | number:'1.0-0' }}
            </span>
            <span class="price-save" *ngIf="product.discount_price">
              Ahorras \${{ (toNumber(product.price) - toNumber(product.discount_price)) | number:'1.0-0' }}
            </span>
          </div>

          <div class="product-description">
            <h3>Descripción</h3>
            <p>{{ product.description }}</p>
          </div>

          <div class="product-tags" *ngIf="product.tags">
            <span class="tag" *ngFor="let tag of getTags()">{{ tag }}</span>
          </div>

          <div class="purchase-section">
            <div class="quantity-selector">
              <button (click)="decreaseQty()" [disabled]="quantity <= 1">−</button>
              <span>{{ quantity }}</span>
              <button (click)="increaseQty()" [disabled]="quantity >= product.stock">+</button>
            </div>
            <button class="btn-add-cart" (click)="addToCart()" [disabled]="product.stock === 0">
              🛒 Agregar al carrito
            </button>
            <a routerLink="/cart" class="btn-buy-now" (click)="addToCart()">
              ⚡ Comprar ahora
            </a>
          </div>

          <div class="guarantees">
            <div class="guarantee-item">
              <span>🔒</span>
              <div><strong>Pago seguro</strong><p>100% protegido</p></div>
            </div>
            <div class="guarantee-item">
              <span>🚚</span>
              <div><strong>Envío rápido</strong><p>2-5 días hábiles</p></div>
            </div>
            <div class="guarantee-item">
              <span>↩️</span>
              <div><strong>Devoluciones</strong><p>30 días gratis</p></div>
            </div>
          </div>

          <div class="seller-card" *ngIf="getUser()">
            <div class="seller-avatar">🏪</div>
            <div class="seller-info">
              <strong>{{ getUser()?.name }}</strong>
              <p>Vendedor verificado</p>
            </div>
            <span class="seller-badge">✅ Verificado</span>
          </div>
        </div>
      </div>

      <div class="reviews-section" *ngIf="getReviews().length > 0">
        <h2>Reseñas ({{ getReviews().length }})</h2>
        <div class="reviews-grid">
          <div class="review-card" *ngFor="let review of getReviews()">
            <div class="review-header">
              <div class="review-avatar">{{ review.user?.name?.charAt(0) || 'U' }}</div>
              <div>
                <strong>{{ review.user?.name || 'Usuario' }}</strong>
                <div class="review-stars">
                  <span *ngFor="let s of getStars(review.rating)">⭐</span>
                </div>
              </div>
            </div>
            <p class="review-comment">{{ review.comment }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="not-found" *ngIf="!loading && !product">
      <span>😕</span>
      <h2>Producto no encontrado</h2>
      <a routerLink="/products">Ver todos los productos</a>
    </div>

    <div class="toast" [class.show]="showToast">✅ Producto agregado al carrito</div>
  `,
  styles: [`
    .loading-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 60vh;
    }
    .spinner {
      width: 48px;
      height: 48px;
      border: 3px solid rgba(233,69,96,0.2);
      border-top-color: #e94560;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .page {
      max-width: 1400px;
      margin: 0 auto;
      padding: 32px 24px;
    }
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 32px;
      font-size: 14px;
      color: #8892b0;
    }
    .breadcrumb a { color: #8892b0; text-decoration: none; }
    .breadcrumb a:hover { color: #e94560; }
    .product-layout {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      margin-bottom: 60px;
    }
    .main-image {
      position: relative;
      border-radius: 24px;
      overflow: hidden;
      background: #16213e;
      aspect-ratio: 1;
    }
    .main-image img { width: 100%; height: 100%; object-fit: cover; }
    .image-badges {
      position: absolute;
      top: 16px;
      left: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .badge-featured, .badge-discount {
      font-size: 12px;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: 20px;
    }
    .badge-featured { background: #f0a500; color: #1a1a2e; }
    .badge-discount { background: #e94560; color: white; }
    .product-category {
      font-size: 13px;
      color: #e94560;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 12px;
    }
    .product-title {
      font-size: 32px;
      font-weight: 900;
      color: white;
      line-height: 1.2;
      margin-bottom: 20px;
    }
    .product-meta {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
      flex-wrap: wrap;
    }
    .meta-item { color: #8892b0; font-size: 13px; }
    .meta-stock { font-size: 13px; font-weight: 600; color: #10b981; }
    .meta-stock.low { color: #f0a500; }
    .meta-stock.out { color: #e94560; }
    .product-price {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 28px;
      flex-wrap: wrap;
    }
    .price-main { font-size: 42px; font-weight: 900; color: #e94560; }
    .price-old { font-size: 22px; color: #8892b0; text-decoration: line-through; }
    .price-save {
      background: rgba(16,185,129,0.15);
      color: #10b981;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 700;
    }
    .product-description { margin-bottom: 24px; }
    .product-description h3 { color: white; font-size: 17px; font-weight: 700; margin-bottom: 10px; }
    .product-description p { color: #8892b0; font-size: 15px; line-height: 1.7; }
    .product-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px; }
    .tag {
      background: rgba(233,69,96,0.1);
      color: #e94560;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      border: 1px solid rgba(233,69,96,0.3);
    }
    .purchase-section {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 28px;
      flex-wrap: wrap;
    }
    .quantity-selector {
      display: flex;
      align-items: center;
      background: #16213e;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,0.1);
    }
    .quantity-selector button {
      background: none;
      border: none;
      color: white;
      width: 40px;
      height: 44px;
      font-size: 20px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .quantity-selector button:hover:not(:disabled) { background: rgba(233,69,96,0.2); }
    .quantity-selector button:disabled { opacity: 0.3; cursor: not-allowed; }
    .quantity-selector span {
      color: white;
      font-size: 16px;
      font-weight: 700;
      width: 40px;
      text-align: center;
    }
    .btn-add-cart {
      flex: 1;
      padding: 12px 24px;
      background: #e94560;
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-add-cart:hover:not(:disabled) { background: #c73652; }
    .btn-add-cart:disabled { background: #444; cursor: not-allowed; }
    .btn-buy-now {
      padding: 12px 24px;
      background: #0f3460;
      color: white;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 700;
      text-decoration: none;
      transition: all 0.2s;
      white-space: nowrap;
    }
    .btn-buy-now:hover { background: #16213e; }
    .guarantees {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 28px;
    }
    .guarantee-item {
      background: #16213e;
      border-radius: 12px;
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 10px;
      border: 1px solid rgba(255,255,255,0.05);
    }
    .guarantee-item span { font-size: 24px; }
    .guarantee-item strong { display: block; color: white; font-size: 13px; }
    .guarantee-item p { color: #8892b0; font-size: 12px; margin: 0; }
    .seller-card {
      background: #16213e;
      border-radius: 16px;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      gap: 14px;
      border: 1px solid rgba(255,255,255,0.05);
    }
    .seller-avatar {
      width: 48px;
      height: 48px;
      background: #0f3460;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }
    .seller-info strong { display: block; color: white; font-size: 15px; }
    .seller-info p { color: #8892b0; font-size: 13px; margin: 0; }
    .seller-badge {
      margin-left: auto;
      background: rgba(16,185,129,0.15);
      color: #10b981;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
    }
    .reviews-section { margin-top: 48px; }
    .reviews-section h2 { color: white; font-size: 22px; font-weight: 800; margin-bottom: 24px; }
    .reviews-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }
    .review-card {
      background: #16213e;
      border-radius: 16px;
      padding: 20px;
      border: 1px solid rgba(255,255,255,0.05);
    }
    .review-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
    .review-avatar {
      width: 40px;
      height: 40px;
      background: #e94560;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 16px;
    }
    .review-header strong { display: block; color: white; font-size: 14px; }
    .review-stars { font-size: 12px; }
    .review-comment { color: #8892b0; font-size: 14px; line-height: 1.6; }
    .not-found {
      text-align: center;
      padding: 100px 24px;
      color: #8892b0;
    }
    .not-found span { font-size: 64px; display: block; margin-bottom: 16px; }
    .not-found h2 { color: white; font-size: 24px; margin-bottom: 16px; }
    .not-found a { color: #e94560; text-decoration: none; font-weight: 600; }
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #1a1a2e;
      color: white;
      padding: 14px 24px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 600;
      border: 1px solid rgba(233,69,96,0.5);
      transform: translateY(100px);
      opacity: 0;
      transition: all 0.3s;
      z-index: 9999;
    }
    .toast.show { transform: translateY(0); opacity: 1; }
    @media (max-width: 768px) {
      .product-layout { grid-template-columns: 1fr; }
      .guarantees { grid-template-columns: 1fr; }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: any = null;
  loading = true;
  quantity = 1;
  showToast = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productService.getProduct(+id).subscribe({
        next: (res: any) => {
          this.product = res.data || res;
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: () => {
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    } else {
      this.loading = false;
    }
  }

  getUser(): any {
    return this.product?.user || this.product?.seller || null;
  }

  getReviews(): any[] {
    return this.product?.reviews || [];
  }

  toNumber(val: any): number {
    return parseFloat(val) || 0;
  }

  getPrice(): number {
    return this.product?.discount_price
      ? this.toNumber(this.product.discount_price)
      : this.toNumber(this.product?.price);
  }

  getImage(): string {
    if (this.product?.images?.length > 0) {
      return this.product.images.find((i: any) => i.is_primary)?.image_url
        || this.product.images[0].image_url;
    }
    return 'https://placehold.co/600x600/0f3460/white?text=Producto';
  }

  getDiscount(): number {
    if (!this.product?.discount_price) return 0;
    return Math.round((1 - this.toNumber(this.product.discount_price) / this.toNumber(this.product.price)) * 100);
  }

  getTags(): string[] {
    return this.product?.tags?.split(',').map((t: string) => t.trim()) || [];
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }

  increaseQty(): void {
    if (this.product && this.quantity < this.product.stock) this.quantity++;
  }

  decreaseQty(): void {
    if (this.quantity > 1) this.quantity--;
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addItem(this.product, this.quantity);
      this.showToast = true;
      setTimeout(() => this.showToast = false, 2500);
    }
  }

  onImageError(event: any): void {
    event.target.src = 'https://placehold.co/600x600/0f3460/white?text=Producto';
  }
}