import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../core/services/product';
import { CartService } from '../../../core/services/cart';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card';
import { Product } from '../../../core/models/product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, ProductCardComponent],
  template: `
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <span class="hero-badge">🚀 Nuevo marketplace 2026</span>
          <h1>Compra y vende<br><span class="hero-accent">sin límites</span></h1>
          <p>Descubre miles de productos de los mejores vendedores de Latinoamérica. Precios increíbles, envío rápido.</p>
          <div class="hero-actions">
            <a routerLink="/products" class="btn-hero-primary">Explorar productos</a>
            <a routerLink="/register" class="btn-hero-secondary">Vender ahora →</a>
          </div>
          <div class="hero-stats">
            <div class="stat"><strong>10K+</strong><span>Productos</span></div>
            <div class="stat"><strong>5K+</strong><span>Vendedores</span></div>
            <div class="stat"><strong>50K+</strong><span>Compradores</span></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-card floating"><span class="hero-card-icon">📦</span><div><strong>Envío gratis</strong><p>En pedidos +$50</p></div></div>
          <div class="hero-card floating-2"><span class="hero-card-icon">🔒</span><div><strong>Pago seguro</strong><p>100% garantizado</p></div></div>
          <div class="hero-card floating-3"><span class="hero-card-icon">⭐</span><div><strong>4.9/5</strong><p>Calificación</p></div></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-container">
        <div class="section-header">
          <h2>Categorías populares</h2>
          <a routerLink="/products" class="see-all">Ver todas →</a>
        </div>
        <div class="categories-grid">
          <a *ngFor="let cat of categories" routerLink="/products" [queryParams]="{category: cat.id}" class="cat-card">
            <span class="cat-icon">{{ cat.icon }}</span>
            <span class="cat-name">{{ cat.name }}</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="section-container">
        <div class="section-header">
          <h2>⭐ Productos destacados</h2>
          <a routerLink="/products" class="see-all">Ver todos →</a>
        </div>
        <div class="products-grid" *ngIf="!loadingFeatured && featuredProducts.length > 0">
          <app-product-card *ngFor="let product of featuredProducts" [product]="product" (addToCart)="onAddToCart($event)"></app-product-card>
        </div>
        <div class="loading" *ngIf="loadingFeatured"><div class="spinner"></div><p>Cargando...</p></div>
      </div>
    </section>

    <section class="banner-section">
      <div class="banner">
        <div class="banner-text">
          <h2>🎉 Oferta especial</h2>
          <p>Usa el código <strong>NEXOFF20</strong> y obtén 20% de descuento en tu primera compra</p>
        </div>
        <a routerLink="/products" class="btn-banner">Comprar ahora</a>
      </div>
    </section>

    <section class="section">
      <div class="section-container">
        <div class="section-header">
          <h2>🔥 Más populares</h2>
          <a routerLink="/products" [queryParams]="{sort: 'popular'}" class="see-all">Ver todos →</a>
        </div>
        <div class="products-grid" *ngIf="!loadingPopular && popularProducts.length > 0">
          <app-product-card *ngFor="let product of popularProducts" [product]="product" (addToCart)="onAddToCart($event)"></app-product-card>
        </div>
        <div class="loading" *ngIf="loadingPopular"><div class="spinner"></div></div>
      </div>
    </section>

    <div class="toast" [class.show]="showToast">✅ Producto agregado al carrito</div>
  `,
  styles: [`
    .hero { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); min-height: 500px; display: flex; align-items: center; padding: 60px 24px; }
    .hero-content { max-width: 1400px; margin: 0 auto; width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
    .hero-badge { display: inline-block; background: rgba(233,69,96,0.2); color: #e94560; padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; margin-bottom: 20px; border: 1px solid rgba(233,69,96,0.3); }
    .hero-text h1 { font-size: 52px; font-weight: 900; color: white; line-height: 1.1; margin-bottom: 20px; }
    .hero-accent { color: #e94560; }
    .hero-text p { font-size: 18px; color: #8892b0; line-height: 1.6; margin-bottom: 32px; max-width: 480px; }
    .hero-actions { display: flex; gap: 16px; margin-bottom: 40px; flex-wrap: wrap; }
    .btn-hero-primary { background: #e94560; color: white; padding: 14px 32px; border-radius: 30px; text-decoration: none; font-weight: 700; font-size: 16px; transition: all 0.2s; }
    .btn-hero-primary:hover { background: #c73652; transform: translateY(-2px); }
    .btn-hero-secondary { color: white; padding: 14px 32px; border-radius: 30px; text-decoration: none; font-weight: 600; font-size: 16px; border: 2px solid rgba(255,255,255,0.3); transition: all 0.2s; }
    .btn-hero-secondary:hover { border-color: white; background: rgba(255,255,255,0.1); }
    .hero-stats { display: flex; gap: 32px; }
    .stat { display: flex; flex-direction: column; }
    .stat strong { font-size: 24px; font-weight: 800; color: white; }
    .stat span { font-size: 13px; color: #8892b0; }
    .hero-visual { position: relative; height: 300px; display: flex; align-items: center; justify-content: center; }
    .hero-card { position: absolute; background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2); border-radius: 16px; padding: 16px 20px; display: flex; align-items: center; gap: 12px; color: white; }
    .hero-card strong { display: block; font-size: 14px; font-weight: 700; }
    .hero-card p { font-size: 12px; color: #8892b0; margin: 0; }
    .hero-card-icon { font-size: 28px; }
    .floating { top: 20px; left: 20px; animation: float 3s ease-in-out infinite; }
    .floating-2 { bottom: 40px; right: 20px; animation: float 3s ease-in-out infinite 1s; }
    .floating-3 { top: 50%; left: 50%; animation: float3 3s ease-in-out infinite 0.5s; }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes float3 { 0%, 100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-10px); } }
    .section { padding: 60px 24px; }
    .section-dark { background: #16213e; }
    .section-container { max-width: 1400px; margin: 0 auto; }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    .section-header h2 { font-size: 26px; font-weight: 800; color: white; }
    .see-all { color: #e94560; text-decoration: none; font-size: 14px; font-weight: 600; transition: opacity 0.2s; }
    .see-all:hover { opacity: 0.8; }
    .categories-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 16px; }
    .cat-card { background: #16213e; border-radius: 16px; padding: 20px 12px; text-align: center; text-decoration: none; border: 1px solid rgba(255,255,255,0.05); transition: all 0.2s; display: flex; flex-direction: column; align-items: center; gap: 10px; }
    .cat-card:hover { background: #0f3460; transform: translateY(-4px); border-color: #e94560; }
    .cat-icon { font-size: 32px; }
    .cat-name { font-size: 13px; color: white; font-weight: 500; }
    .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 24px; }
    .banner-section { padding: 40px 24px; }
    .banner { max-width: 1400px; margin: 0 auto; background: linear-gradient(135deg, #e94560, #c73652); border-radius: 24px; padding: 48px; display: flex; justify-content: space-between; align-items: center; gap: 24px; }
    .banner-text h2 { font-size: 28px; font-weight: 800; color: white; margin-bottom: 8px; }
    .banner-text p { color: rgba(255,255,255,0.85); font-size: 16px; }
    .banner-text strong { color: white; font-size: 18px; }
    .btn-banner { background: white; color: #e94560; padding: 14px 32px; border-radius: 30px; text-decoration: none; font-weight: 700; font-size: 16px; white-space: nowrap; transition: all 0.2s; }
    .btn-banner:hover { transform: scale(1.05); }
    .loading { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 60px; color: #8892b0; }
    .spinner { width: 40px; height: 40px; border: 3px solid rgba(233,69,96,0.2); border-top-color: #e94560; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .toast { position: fixed; bottom: 24px; right: 24px; background: #1a1a2e; color: white; padding: 14px 24px; border-radius: 12px; font-size: 14px; font-weight: 600; border: 1px solid rgba(233,69,96,0.5); transform: translateY(100px); opacity: 0; transition: all 0.3s; z-index: 9999; }
    .toast.show { transform: translateY(0); opacity: 1; }
    @media (max-width: 768px) { .hero-content { grid-template-columns: 1fr; } .hero-visual { display: none; } .hero-text h1 { font-size: 36px; } .categories-grid { grid-template-columns: repeat(4, 1fr); } .banner { flex-direction: column; text-align: center; } }
  `]
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  popularProducts: Product[] = [];
  loadingFeatured = true;
  loadingPopular = true;
  showToast = false;

  categories = [
    { id: 1,  name: 'Electrónica', icon: '💻' },
    { id: 7,  name: 'Moda',        icon: '👟' },
    { id: 13, name: 'Hogar',       icon: '🏠' },
    { id: 18, name: 'Deportes',    icon: '⚽' },
    { id: 23, name: 'Gaming',      icon: '🎮' },
    { id: 28, name: 'Libros',      icon: '📚' },
    { id: 33, name: 'Belleza',     icon: '💄' },
  ];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productService.getFeatured().subscribe({
      next: (res: any) => {
        this.featuredProducts = res?.data ?? (Array.isArray(res) ? res : []);
        this.loadingFeatured = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loadingFeatured = false;
        this.cdr.detectChanges();
      }
    });

    this.productService.getPopular().subscribe({
      next: (res: any) => {
        this.popularProducts = res?.data ?? (Array.isArray(res) ? res : []);
        this.loadingPopular = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loadingPopular = false;
        this.cdr.detectChanges();
      }
    });
  }

  onAddToCart(product: Product): void {
    this.cartService.addItem(product);
    this.showToast = true;
    setTimeout(() => this.showToast = false, 2500);
  }
}
