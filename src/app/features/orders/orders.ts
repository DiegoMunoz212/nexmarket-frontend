import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Mis ordenes</h1>
      </div>
      <div class="loading" *ngIf="loading"><div class="spinner"></div></div>
      <div class="table-container" *ngIf="!loading && orders.length > 0">
        <table class="table">
          <thead>
            <tr><th>ID</th><th>Total</th><th>Estado</th><th>Direccion</th><th>Fecha</th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let o of orders">
              <td class="order-id">#{{ o.id }}</td>
              <td><span class="price">{{ fmtPrice(o.total) }}</span></td>
              <td><span class="status-badge" [ngClass]="o.status">{{ getStatusLabel(o.status) }}</span></td>
              <td class="muted">{{ o.shipping_address }}</td>
              <td class="muted">{{ o.created_at }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="empty" *ngIf="!loading && orders.length === 0">
        <span>📋</span>
        <h3>No tienes ordenes aun</h3>
        <a routerLink="/products">Explorar productos</a>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1400px; margin: 0 auto; padding: 32px 24px; }
    .page-header { margin-bottom: 32px; }
    .page-header h1 { font-size: 28px; font-weight: 900; color: white; }
    .table-container { background: #16213e; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.05); }
    .table { width: 100%; border-collapse: collapse; }
    .table th { padding: 14px 20px; text-align: left; color: #8892b0; font-size: 12px; font-weight: 600; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .table td { padding: 14px 20px; border-bottom: 1px solid rgba(255,255,255,0.03); color: #ccd6f6; font-size: 14px; }
    .table tr:last-child td { border-bottom: none; }
    .price { color: #e94560; font-weight: 700; }
    .order-id { color: #e94560; font-weight: 600; }
    .muted { color: #8892b0; font-size: 13px; }
    .status-badge { padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; background: rgba(16,185,129,0.15); color: #10b981; }
    .status-badge.pending { background: rgba(240,165,0,0.15); color: #f0a500; }
    .status-badge.processing { background: rgba(99,102,241,0.15); color: #6366f1; }
    .status-badge.delivered { background: rgba(16,185,129,0.15); color: #10b981; }
    .status-badge.cancelled { background: rgba(233,69,96,0.15); color: #e94560; }
    .empty { text-align: center; padding: 80px 24px; color: #8892b0; background: #16213e; border-radius: 16px; }
    .empty span { font-size: 48px; display: block; margin-bottom: 16px; }
    .empty h3 { color: white; font-size: 20px; margin-bottom: 16px; }
    .empty a { color: #e94560; text-decoration: none; font-weight: 600; }
    .loading { display: flex; justify-content: center; padding: 60px; }
    .spinner { width: 36px; height: 36px; border: 3px solid rgba(233,69,96,0.2); border-top-color: #e94560; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class OrdersComponent implements OnInit {
  orders: any[] = [];
  loading = true;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.http.get(environment.apiUrl + '/orders').subscribe({
      next: (res: any) => {
        this.orders = res?.data ?? (Array.isArray(res) ? res : []);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  fmtPrice(val: any): string {
    const n = parseFloat(val) || 0;
    return '$' + Math.round(n).toLocaleString('en-US');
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
}
