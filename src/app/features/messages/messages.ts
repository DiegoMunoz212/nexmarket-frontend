import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Mensajes</h1>
      </div>
      <div class="loading" *ngIf="loading"><div class="spinner"></div></div>
      <div class="conversations" *ngIf="!loading && conversations.length > 0">
        <div class="conv-card" *ngFor="let c of conversations">
          <div class="conv-avatar">💬</div>
          <div class="conv-info">
            <strong>Conversación #{{ c.id }}</strong>
            <p>Producto ID: {{ c.product_id }}</p>
            <span class="conv-date">{{ c.last_message_at | date:'dd/MM/yyyy HH:mm' }}</span>
          </div>
        </div>
      </div>
      <div class="empty" *ngIf="!loading && conversations.length === 0">
        <span>💬</span>
        <h3>No tienes mensajes aún</h3>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1400px; margin: 0 auto; padding: 32px 24px; }
    .page-header { margin-bottom: 32px; }
    .page-header h1 { font-size: 28px; font-weight: 900; color: white; }
    .conversations { display: flex; flex-direction: column; gap: 12px; }
    .conv-card { background: #16213e; border-radius: 16px; padding: 20px; display: flex; align-items: center; gap: 16px; border: 1px solid rgba(255,255,255,0.05); cursor: pointer; transition: all 0.2s; }
    .conv-card:hover { border-color: #e94560; }
    .conv-avatar { width: 48px; height: 48px; background: #0f3460; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
    .conv-info strong { display: block; color: white; font-size: 15px; margin-bottom: 4px; }
    .conv-info p { color: #8892b0; font-size: 13px; margin: 0 0 4px; }
    .conv-date { color: #8892b0; font-size: 12px; }
    .empty { text-align: center; padding: 80px 24px; color: #8892b0; background: #16213e; border-radius: 16px; }
    .empty span { font-size: 48px; display: block; margin-bottom: 16px; }
    .empty h3 { color: white; font-size: 20px; }
    .loading { display: flex; justify-content: center; padding: 60px; }
    .spinner { width: 36px; height: 36px; border: 3px solid rgba(233,69,96,0.2); border-top-color: #e94560; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class MessagesComponent implements OnInit {
  conversations: any[] = [];
  loading = true;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.http.get(`${environment.apiUrl}/conversations`).subscribe({
      next: (res: any) => {
        this.conversations = Array.isArray(res) ? res : res?.data ?? [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }
}
