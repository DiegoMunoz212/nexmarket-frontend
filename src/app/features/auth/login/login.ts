import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <a routerLink="/" class="auth-logo">🛒 Nex<span>Market</span></a>
          <h1>Bienvenido de vuelta</h1>
          <p>Inicia sesión para continuar</p>
        </div>

        <div class="error-alert" *ngIf="error">
          ⚠️ {{ error }}
        </div>

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div class="form-group">
            <label>Correo electrónico</label>
            <input
              type="email"
              [(ngModel)]="email"
              name="email"
              placeholder="tu@email.com"
              required
              class="form-input"
            />
          </div>
          <div class="form-group">
            <label>Contraseña</label>
            <div class="input-password">
              <input
                [type]="showPassword ? 'text' : 'password'"
                [(ngModel)]="password"
                name="password"
                placeholder="Tu contraseña"
                required
                class="form-input"
              />
              <button type="button" class="toggle-password" (click)="showPassword = !showPassword">
                {{ showPassword ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>

          <button type="submit" class="btn-submit" [disabled]="loading">
            <span *ngIf="!loading">Iniciar sesión</span>
            <span *ngIf="loading" class="spinner-btn"></span>
          </button>
        </form>

        <div class="auth-divider"><span>o prueba con</span></div>

        <div class="demo-accounts">
          <p class="demo-title">Cuentas de prueba:</p>
          <button class="demo-btn" (click)="fillDemo('buyer')">👤 Comprador</button>
          <button class="demo-btn" (click)="fillDemo('seller')">🏪 Vendedor</button>
          <button class="demo-btn" (click)="fillDemo('admin')">⚙️ Admin</button>
        </div>

        <p class="auth-footer">
          ¿No tienes cuenta? <a routerLink="/register">Regístrate gratis</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .auth-card {
      background: #16213e;
      border-radius: 24px;
      padding: 48px;
      width: 100%;
      max-width: 440px;
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: 0 24px 80px rgba(0,0,0,0.4);
    }
    .auth-header { text-align: center; margin-bottom: 32px; }
    .auth-logo {
      font-size: 24px;
      font-weight: 800;
      color: white;
      text-decoration: none;
      display: inline-block;
      margin-bottom: 20px;
    }
    .auth-logo span { color: #e94560; }
    .auth-header h1 { font-size: 26px; font-weight: 800; color: white; margin-bottom: 8px; }
    .auth-header p { color: #8892b0; font-size: 15px; }
    .error-alert {
      background: rgba(233,69,96,0.15);
      border: 1px solid rgba(233,69,96,0.4);
      color: #e94560;
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 14px;
      margin-bottom: 20px;
    }
    .form-group { margin-bottom: 20px; }
    .form-group label {
      display: block;
      color: #8892b0;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .form-input {
      width: 100%;
      padding: 12px 16px;
      background: #1a1a2e;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px;
      color: white;
      font-size: 15px;
      outline: none;
      transition: border-color 0.2s;
      box-sizing: border-box;
    }
    .form-input:focus { border-color: #e94560; }
    .form-input::placeholder { color: #4a5568; }
    .input-password { position: relative; }
    .input-password .form-input { padding-right: 48px; }
    .toggle-password {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      font-size: 18px;
    }
    .btn-submit {
      width: 100%;
      padding: 14px;
      background: #e94560;
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      margin-top: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 50px;
    }
    .btn-submit:hover:not(:disabled) { background: #c73652; transform: translateY(-1px); }
    .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
    .spinner-btn {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .auth-divider {
      text-align: center;
      margin: 24px 0;
      position: relative;
      color: #8892b0;
      font-size: 13px;
    }
    .auth-divider::before, .auth-divider::after {
      content: '';
      position: absolute;
      top: 50%;
      width: 35%;
      height: 1px;
      background: rgba(255,255,255,0.1);
    }
    .auth-divider::before { left: 0; }
    .auth-divider::after { right: 0; }
    .demo-accounts { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
    .demo-title { color: #8892b0; font-size: 12px; text-align: center; margin-bottom: 4px; }
    .demo-btn {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      color: white;
      padding: 10px;
      border-radius: 10px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    }
    .demo-btn:hover { background: rgba(233,69,96,0.15); border-color: #e94560; }
    .auth-footer { text-align: center; color: #8892b0; font-size: 14px; }
    .auth-footer a { color: #e94560; text-decoration: none; font-weight: 600; }
    .auth-footer a:hover { text-decoration: underline; }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';
  showPassword = false;

  constructor(private authService: AuthService, private router: Router) {}

  fillDemo(role: string): void {
    const accounts: any = {
      buyer:  { email: 'maria@test.com',          password: 'password123' },
      seller: { email: 'techstore@nexmarket.com',  password: 'password123' },
      admin:  { email: 'admin@nexmarket.com',      password: 'password123' },
    };
    this.email    = accounts[role].email;
    this.password = accounts[role].password;
  }

  onSubmit(): void {
    if (!this.email || !this.password) return;
    this.loading = true;
    this.error   = '';

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        this.error   = err.error?.message || 'Credenciales incorrectas';
        this.loading = false;
      }
    });
  }
}