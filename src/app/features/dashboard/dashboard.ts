import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Dashboard</h1>
          <p class="subtitle">Bienvenido, {{ user?.name }}!</p>
        </div>
        <a routerLink="/products" class="btn-new">+ Explorar</a>
      </div>

      <div class="stats-grid" *ngIf="!loadingStats">
        <div class="stat-card">
          <div class="stat-icon red">💰</div>
          <div><p class="stat-label">Ingresos totales</p><h3 class="stat-value">{{ fmtPrice(summary?.total_revenue) }}</h3></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green">📦</div>
          <div><p class="stat-label">Total órdenes</p><h3 class="stat-value">{{ summary?.total_orders || 0 }}</h3></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon yellow">🛍️</div>
          <div><p class="stat-label">Mis productos</p><h3 class="stat-value">{{ summary?.total_products || 0 }}</h3></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon purple">👁️</div>
          <div><p class="stat-label">Vistas totales</p><h3 class="stat-value">{{ summary?.total_views || 0 }}</h3></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon red">⭐</div>
          <div><p class="stat-label">Calificación</p><h3 class="stat-value">{{ fmtRating(summary?.avg_rating) }}</h3></div>
        </div>
      </div>
      <div class="loading" *ngIf="loadingStats"><div class="spinner"></div></div>

      <div class="section">
        <div class="section-header">
          <h2>Mis productos</h2>
          <span class="badge">{{ myProducts.length }} total</span>
        </div>
        <div class="table-container" *ngIf="!loadingProducts && myProducts.length > 0">
          <table class="table">
            <thead><tr><th>Producto</th><th>Precio</th><th>Stock</th><th>Vistas</th><th>Estado</th></tr></thead>
            <tbody>
              <tr *ngFor="let p of myProducts">
                <td>
                  <a [routerLink]="['/products', p.id]" class="product-link">
                    <div class="product-thumb"><img [src]="getImg(p)" (error)="onImgError($event)" [alt]="p.name" /></div>
                    <span>{{ p.name }}</span>
                  </a>
                </td>
                <td><span class="price">{{ fmtPrice(p.discount_price || p.price) }}</span></td>
                <td><span class="stock-badge" [class.low]="p.stock < 5" [class.out]="p.stock === 0">{{ p.stock }}</span></td>
                <td class="muted">{{ p.views }}</td>
                <td><span class="status-badge" [class.active]="p.status === 'active'" [class.paused]="p.status !== 'active'">{{ p.status === 'active' ? 'Activo' : 'Pausado' }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="loading" *ngIf="loadingProducts"><div class="spinner"></div></div>
        <div class="empty" *ngIf="!loadingProducts && myProducts.length === 0"><p>No tienes productos aún</p></div>
      </div>

      <div class="section">
        <div class="section-header">
          <h2>Órdenes recientes</h2>
          <a routerLink="/orders" class="see-all">Ver todas</a>
        </div>
        <div class="table-container" *ngIf="!loadingOrders && orders.length > 0">
          <table class="table">
            <thead><tr><th>ID</th><th>Total</th><th>Estado</th><th>Fecha</th></tr></thead>
            <tbody>
              <tr *ngFor="let o of orders.slice(0,5)">
                <td class="order-id">#{{ o.id }}</td>
                <td><span class="price">{{ fmtPrice(o.total) }}</span></td>
                <td><span class="status-badge" [ngClass]="o.status">{{ getStatusLabel(o.status) }}</span></td>
                <td class="muted">{{ o.created_at }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="loading" *ngIf="loadingOrders"><div class="spinner"></div></div>
        <div class="empty" *ngIf="!loadingOrders && orders.length === 0"><p>No hay órdenes aún</p></div>
      </div>

      <div class="quick-links">
        <a routerLink="/orders" class="quick-link"><span>📋</span><strong>Mis órdenes</strong><p>Ver historial completo</p></a>
        <a routerLink="/messages" class="quick-link"><span>💬</span><strong>Mensajes</strong><p>Conversaciones</p></a>
        <a routerLink="/profile" class="quick-link"><span>👤</span><strong>Mi perfil</strong><p>Editar información</p></a>
        <a routerLink="/products" class="quick-link"><span>🛍️</span><strong>Marketplace</strong><p>Ver productos</p></a>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1400px; margin: 0 auto; padding: 32px 24px; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    .page-header h1 { font-size: 28px; font-weight: 900; color: white; margin-bottom: 4px; }
    .subtitle { color: #8892b0; font-size: 15px; }
    .btn-new { background: #e94560; color: white; padding: 10px 20px; border-radius: 10px; text-decoration: none; font-weight: 600; font-size: 14px; }
    .btn-new:hover { background: #c73652; }
    .stats-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; margin-bottom: 40px; }
    .stat-card { background: #16213e; border-radius: 16px; padding: 20px; display: flex; align-items: center; gap: 16px; border: 1px solid rgba(255,255,255,0.05); }
    .stat-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
    .stat-icon.red { background: rgba(233,69,96,0.15); }
    .stat-icon.green { background: rgba(16,185,129,0.15); }
    .stat-icon.yellow { background: rgba(240,165,0,0.15); }
    .stat-icon.purple { background: rgba(99,102,241,0.15); }
    .stat-label { color: #8892b0; font-size: 12px; margin-bottom: 4px; }
    .stat-value { color: white; font-size: 22px; font-weight: 800; }
    .section { margin-bottom: 40px; }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .section-header h2 { color: white; font-size: 18px; font-weight: 700; }
    .badge { background: rgba(233,69,96,0.15); color: #e94560; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .see-all { color: #e94560; text-decoration: none; font-size: 13px; font-weight: 600; }
    .table-container { background: #16213e; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.05); }
    .table { width: 100%; border-collapse: collapse; }
    .table th { padding: 14px 20px; text-align: left; color: #8892b0; font-size: 12px; font-weight: 600; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .table td { padding: 14px 20px; border-bottom: 1px solid rgba(255,255,255,0.03); color: #ccd6f6; font-size: 14px; }
    .table tr:last-child td { border-bottom: none; }
    .product-link { display: flex; align-items: center; gap: 12px; text-decoration: none; color: white; }
    .product-link:hover { color: #e94560; }
    .product-thumb { width: 40px; height: 40px; border-radius: 8px; overflow: hidden; background: #0f3460; flex-shrink: 0; }
    .product-thumb img { width: 100%; height: 100%; object-fit: cover; }
    .price { color: #e94560; font-weight: 700; }
    .muted { color: #8892b0; font-size: 13px; }
    .order-id { color: #e94560; font-weight: 600; }
    .stock-badge { background: rgba(16,185,129,0.15); color: #10b981; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .stock-badge.low { background: rgba(240,165,0,0.15); color: #f0a500; }
    .stock-badge.out { background: rgba(233,69,96,0.15); color: #e94560; }
    .status-badge { padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; background: rgba(16,185,129,0.15); color: #10b981; }
    .status-badge.active { background: rgba(16,185,129,0.15); color: #10b981; }
    .status-badge.paused { background: rgba(240,165,0,0.15); color: #f0a500; }
    .status-badge.pending { background: rgba(240,165,0,0.15); color: #f0a500; }
    .status-badge.delivered { background: rgba(16,185,129,0.15); color: #10b981; }
    .status-badge.cancelled { background: rgba(233,69,96,0.15); color: #e94560; }
    .status-badge.processing { background: rgba(99,102,241,0.15); color: #6366f1; }
    .empty { padding: 40px; text-align: center; color: #8892b0; background: #16213e; border-radius: 16px; }
    .quick-links { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .quick-link { background: #16213e; border-radius: 16px; padding: 24px; text-decoration: none; border: 1px solid rgba(255,255,255,0.05); transition: all 0.2s; display: flex; flex-direction: column; gap: 8px; }
    .quick-link:hover { border-color: #e94560; transform: translateY(-2px); }
    .quick-link span { font-size: 28px; }
    .quick-link strong { color: white; font-size: 15px; }
    .quick-link p { color: #8892b0; font-size: 13px; margin: 0; }
    .loading { display: flex; justify-content: center; padding: 40px; }
    .spinner { width: 36px; height: 36px; border: 3px solid rgba(233,69,96,0.2); border-top-color: #e94560; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 1024px) { .stats-grid { grid-template-columns: repeat(3, 1fr); } .quick-links { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } .quick-links { grid-template-columns: 1fr; } }
  `]
})
export class DashboardComponent implements OnInit {
  summary: any = null;
  myProducts: any[] = [];
  orders: any[] = [];
  loadingStats = true;
  loadingProducts = true;
  loadingOrders = true;
  user: any = null;

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.user = this.authService.currentUser();
    this.http.get(environment.apiUrl + '/seller-analytics/summary').subscribe({
      next: (res: any) => { this.summary = res; this.loadingStats = false; this.cdr.detectChanges(); },
      error: () => { this.loadingStats = false; this.cdr.detectChanges(); }
    });
    this.http.get(environment.apiUrl + '/products').subscribe({
      next: (res: any) => { this.myProducts = res?.data ?? (Array.isArray(res) ? res : []); this.loadingProducts = false; this.cdr.detectChanges(); },
      error: () => { this.loadingProducts = false; this.cdr.detectChanges(); }
    });
    this.http.get(environment.apiUrl + '/orders').subscribe({
      next: (res: any) => { this.orders = res?.data ?? (Array.isArray(res) ? res : []); this.loadingOrders = false; this.cdr.detectChanges(); },
      error: () => { this.loadingOrders = false; this.cdr.detectChanges(); }
    });
  }

  fmtPrice(val: any): string {
    const n = parseFloat(val) || 0;
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  fmtRating(val: any): string {
    const n = parseFloat(val) || 0;
    return n.toFixed(1);
  }

  getStatusLabel(status: string): string {
    const labels: any = {
      pending: 'Pendiente',
      processing: 'Procesando',
      shipped: 'Enviado',
      delivered: 'Entregado',
      cancelled: 'Cancelado'
    };
    return labels[status] || status;
  }

  getImg(product: any): string {
    if (product.images?.length > 0) {
      return product.images.find((i: any) => i.is_primary)?.image_url || product.images[0].image_url;
    }
    return 'https://placehold.co/40x40/0f3460/white?text=P';
  }

  onImgError(event: any): void {
    event.target.src = 'https://placehold.co/40x40/0f3460/white?text=P';
  }
}
