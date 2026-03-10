import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Mi perfil</h1>
      </div>
      <div class="profile-card" *ngIf="user">
        <div class="profile-avatar">{{ user.name?.charAt(0) }}</div>
        <div class="profile-info">
          <h2>{{ user.name }}</h2>
          <p>{{ user.email }}</p>
          <span class="role-badge">{{ user.role }}</span>
        </div>
      </div>
      <div class="info-grid" *ngIf="user">
        <div class="info-item">
          <label>Nombre</label>
          <p>{{ user.name }}</p>
        </div>
        <div class="info-item">
          <label>Email</label>
          <p>{{ user.email }}</p>
        </div>
        <div class="info-item">
          <label>Teléfono</label>
          <p>{{ user.phone || 'No registrado' }}</p>
        </div>
        <div class="info-item">
          <label>Rol</label>
          <p>{{ user.role }}</p>
        </div>
        <div class="info-item">
          <label>Estado</label>
          <p>{{ user.is_active ? '✅ Activo' : '❌ Inactivo' }}</p>
        </div>
      </div>
      <div class="actions">
        <a routerLink="/dashboard" class="btn-secondary">← Volver al dashboard</a>
        <button class="btn-logout" (click)="logout()">Cerrar sesión</button>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 800px; margin: 0 auto; padding: 32px 24px; }
    .page-header { margin-bottom: 32px; }
    .page-header h1 { font-size: 28px; font-weight: 900; color: white; }
    .profile-card { background: #16213e; border-radius: 20px; padding: 32px; display: flex; align-items: center; gap: 24px; margin-bottom: 32px; border: 1px solid rgba(255,255,255,0.05); }
    .profile-avatar { width: 80px; height: 80px; background: #e94560; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 800; color: white; flex-shrink: 0; }
    .profile-info h2 { color: white; font-size: 22px; font-weight: 800; margin-bottom: 4px; }
    .profile-info p { color: #8892b0; font-size: 15px; margin-bottom: 8px; }
    .role-badge { background: rgba(233,69,96,0.15); color: #e94560; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: capitalize; }
    .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 32px; }
    .info-item { background: #16213e; border-radius: 12px; padding: 16px 20px; border: 1px solid rgba(255,255,255,0.05); }
    .info-item label { display: block; color: #8892b0; font-size: 12px; font-weight: 600; text-transform: uppercase; margin-bottom: 6px; }
    .info-item p { color: white; font-size: 15px; margin: 0; }
    .actions { display: flex; gap: 12px; }
    .btn-secondary { background: #16213e; color: white; padding: 12px 24px; border-radius: 10px; text-decoration: none; font-weight: 600; font-size: 14px; border: 1px solid rgba(255,255,255,0.1); transition: all 0.2s; }
    .btn-secondary:hover { border-color: #e94560; }
    .btn-logout { background: rgba(233,69,96,0.15); color: #e94560; padding: 12px 24px; border-radius: 10px; border: 1px solid rgba(233,69,96,0.3); font-weight: 600; font-size: 14px; cursor: pointer; transition: all 0.2s; }
    .btn-logout:hover { background: #e94560; color: white; }
  `]
})
export class ProfileComponent implements OnInit {
  user: any = null;

  constructor(private authService: AuthService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.user = this.authService.currentUser();
    this.cdr.detectChanges();
  }

  logout(): void { this.authService.logout(); }
}
