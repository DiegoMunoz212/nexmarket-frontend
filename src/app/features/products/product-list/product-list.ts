import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../core/services/product';
import { CartService } from '../../../core/services/cart';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card';
import { Product } from '../../../core/models/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  template: `
    <div class="page">
      <aside class="sidebar">
        <div class="filter-section">
          <h3>Categorías</h3>
          <div class="filter-options">
            <label class="filter-option">
              <input type="radio" name="category" [value]="null" [(ngModel)]="selectedCategory" (click)="selectCategory(null)" />
              <span>🌐 Todas</span>
            </label>
            <label class="filter-option" *ngFor="let cat of categories">
              <input type="radio" name="category" [value]="cat.id" [(ngModel)]="selectedCategory" (click)="selectCategory(cat.id)" />
              <span>{{ cat.icon }} {{ cat.name }}</span>
            </label>
          </div>
        </div>
        <div class="filter-section">
          <h3>Precio</h3>
          <div class="price-inputs">
            <input type="number" [(ngModel)]="minPrice" placeholder="Mín" class="price-input" />
            <span>—</span>
            <input type="number" [(ngModel)]="maxPrice" placeholder="Máx" class="price-input" />
          </div>
          <button class="btn-apply-price" (click)="applyFilters()">Aplicar</button>
        </div>
        <div class="filter-section">
          <h3>Ordenar</h3>
          <select [(ngModel)]="sortBy" (change)="applyFilters()" class="sort-select">
            <option value="">Relevancia</option>
            <option value="price_asc">Precio: menor a mayor</option>
            <option value="price_desc">Precio: mayor a menor</option>
            <option value="newest">Más recientes</option>
            <option value="popular">Más populares</option>
          </select>
        </div>
        <button class="btn-clear" (click)="clearFilters()">Limpiar filtros</button>
      </aside>

      <main class="content">
        <div class="search-bar">
          <input type="text" [(ngModel)]="searchQuery" placeholder="Buscar productos..." class="search-input" (keyup.enter)="applyFilters()" />
          <button class="btn-search" (click)="applyFilters()">🔍 Buscar</button>
        </div>
        <div class="results-header">
          <p class="results-count">{{ loading ? 'Buscando...' : totalResults + ' productos encontrados' }}</p>
        </div>
        <div class="products-grid" *ngIf="!loading && products.length > 0">
          <app-product-card *ngFor="let product of products" [product]="product" (addToCart)="onAddToCart($event)"></app-product-card>
        </div>
        <div class="empty-state" *ngIf="!loading && products.length === 0">
          <span class="empty-icon">🔍</span>
          <h3>No encontramos productos</h3>
          <p>Intenta con otros filtros o términos de búsqueda</p>
          <button class="btn-clear-filters" (click)="clearFilters()">Ver todos los productos</button>
        </div>
        <div class="loading" *ngIf="loading">
          <div class="spinner"></div>
          <p>Cargando productos...</p>
        </div>
      </main>
    </div>
    <div class="toast" [class.show]="showToast">✅ Producto agregado al carrito</div>
  `,
  styles: [`
    .page { max-width: 1400px; margin: 0 auto; padding: 32px 24px; display: grid; grid-template-columns: 260px 1fr; gap: 32px; min-height: 80vh; }
    .sidebar { background: #16213e; border-radius: 20px; padding: 24px; height: fit-content; border: 1px solid rgba(255,255,255,0.05); position: sticky; top: 150px; }
    .filter-section { margin-bottom: 28px; }
    .filter-section h3 { color: white; font-size: 15px; font-weight: 700; margin-bottom: 14px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.08); }
    .filter-options { display: flex; flex-direction: column; gap: 10px; }
    .filter-option { display: flex; align-items: center; gap: 10px; color: #8892b0; font-size: 14px; cursor: pointer; transition: color 0.2s; }
    .filter-option:hover { color: white; }
    .filter-option input[type="radio"] { accent-color: #e94560; }
    .price-inputs { display: flex; align-items: center; gap: 8px; color: #8892b0; margin-bottom: 10px; }
    .price-input { flex: 1; padding: 8px 12px; background: #1a1a2e; border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: white; font-size: 13px; outline: none; width: 0; }
    .price-input:focus { border-color: #e94560; }
    .price-input::placeholder { color: #4a5568; }
    .btn-apply-price { width: 100%; padding: 8px; background: rgba(233,69,96,0.15); border: 1px solid rgba(233,69,96,0.4); color: #e94560; border-radius: 10px; cursor: pointer; font-size: 13px; transition: all 0.2s; }
    .btn-apply-price:hover { background: rgba(233,69,96,0.25); }
    .sort-select { width: 100%; padding: 10px 12px; background: #1a1a2e; border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: white; font-size: 14px; outline: none; cursor: pointer; }
    .sort-select:focus { border-color: #e94560; }
    .btn-clear { width: 100%; padding: 10px; background: transparent; border: 1px solid rgba(233,69,96,0.4); color: #e94560; border-radius: 10px; cursor: pointer; font-size: 14px; transition: all 0.2s; }
    .btn-clear:hover { background: rgba(233,69,96,0.1); }
    .content { min-width: 0; }
    .search-bar { display: flex; gap: 12px; margin-bottom: 24px; }
    .search-input { flex: 1; padding: 12px 20px; background: #16213e; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; color: white; font-size: 15px; outline: none; transition: border-color 0.2s; }
    .search-input:focus { border-color: #e94560; }
    .search-input::placeholder { color: #8892b0; }
    .btn-search { padding: 12px 24px; background: #e94560; color: white; border: none; border-radius: 12px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
    .btn-search:hover { background: #c73652; }
    .results-header { margin-bottom: 20px; }
    .results-count { color: #8892b0; font-size: 14px; }
    .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 24px; }
    .empty-state { text-align: center; padding: 80px 24px; color: #8892b0; }
    .empty-icon { font-size: 64px; display: block; margin-bottom: 16px; }
    .empty-state h3 { font-size: 22px; color: white; margin-bottom: 8px; }
    .empty-state p { font-size: 15px; margin-bottom: 24px; }
    .btn-clear-filters { padding: 12px 28px; background: #e94560; color: white; border: none; border-radius: 12px; font-size: 15px; font-weight: 600; cursor: pointer; }
    .loading { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 80px; color: #8892b0; }
    .spinner { width: 40px; height: 40px; border: 3px solid rgba(233,69,96,0.2); border-top-color: #e94560; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .toast { position: fixed; bottom: 24px; right: 24px; background: #1a1a2e; color: white; padding: 14px 24px; border-radius: 12px; font-size: 14px; font-weight: 600; border: 1px solid rgba(233,69,96,0.5); transform: translateY(100px); opacity: 0; transition: all 0.3s; z-index: 9999; }
    .toast.show { transform: translateY(0); opacity: 1; }
    @media (max-width: 768px) { .page { grid-template-columns: 1fr; } .sidebar { position: static; } }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  totalResults = 0;
  showToast = false;
  searchQuery = '';
  selectedCategory: number | null = null;
  minPrice: number | null = null;
  maxPrice: number | null = null;
  sortBy = '';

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
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] ? +params['category'] : null;
      this.searchQuery      = params['search']   || '';
      this.sortBy           = params['sort']     || '';
      this.loadProducts();
    });
  }

  selectCategory(id: number | null): void {
    this.selectedCategory = id;
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading  = true;
    this.products = [];
    this.cdr.detectChanges();

    const filters: any = {};
    if (this.searchQuery)      filters.search    = this.searchQuery;
    if (this.selectedCategory) filters.category  = this.selectedCategory;
    if (this.minPrice)         filters.min_price = this.minPrice;
    if (this.maxPrice)         filters.max_price = this.maxPrice;
    if (this.sortBy)           filters.sort      = this.sortBy;

    this.productService.getProducts(filters).subscribe({
      next: (res: any) => {
        this.products     = res?.data ?? (Array.isArray(res) ? res : []);
        this.totalResults = res?.total ?? this.products.length;
        this.loading      = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.products = [];
        this.loading  = false;
        this.cdr.detectChanges();
      }
    });
  }

  applyFilters(): void { this.loadProducts(); }

  clearFilters(): void {
    this.searchQuery      = '';
    this.selectedCategory = null;
    this.minPrice         = null;
    this.maxPrice         = null;
    this.sortBy           = '';
    this.loadProducts();
  }

  onAddToCart(product: Product): void {
    this.cartService.addItem(product);
    this.showToast = true;
    setTimeout(() => this.showToast = false, 2500);
  }
}
