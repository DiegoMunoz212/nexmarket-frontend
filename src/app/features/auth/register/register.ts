import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <a routerLink="/" class="auth-logo">🛒 Nex<span>Market</span></a>
          <h1>Crear cuenta</h1>
          <p>Únete a miles de compradores y vendedores</p>
        </div>

        <div class="error-alert" *ngIf="error">⚠️ {{ error }}</div>
        <div class="success-alert" *ngIf="success">✅ {{ success }}</div>

        <!-- Role selector -->
        <div class="role-selector">
          <button
            class="role-btn"
            [class.active]="role === 'buyer'"
            (click)="role = 'buyer'"
            type="button"
          >
            <span>👤</span>
            <strong>Comprador</strong>
            <small>Quiero comprar</small>
          </button>
          <button
            class="role-btn"
            [class.active]="role === 'seller'"
            (click)="role = 'seller'"
            type="button"
          >
            <span>🏪</span>
            <strong>Vendedor</strong>
            <small>Quiero vender</small>
          </button>
        </div>

        <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
          <div class="form-group">
            <label>Nombre completo</label>
            <input
              type="text"
              [(ngModel)]="name"
              name="name"
              placeholder="Tu nombre completo"
              required
              class="form-input"
            />
          </div>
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
                placeholder="Mínimo 8 caracteres"
                required
                minlength="8"
                class="form-input"
              />
              <button type="button" class="toggle-password" (click)="showPassword = !showPassword">
                {{ showPassword ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>
          <div class="form-group">
            <label>Confirmar contraseña</label>
            <input
              type="password"
              [(ngModel)]="passwordConfirmation"
              name="password_confirmation"
              placeholder="Repite tu contraseña"
              required
              class="form-input"
            />
          </div>

          <div class="terms">
            <input type="checkbox" [(ngModel)]="acceptTerms" name="terms" id="terms" />
            <label for="terms">
              Acepto los <a href="#">Términos de servicio</a> y la <a href="#">Política de privacidad</a>
            </label>
          </div>

          <button type="submit" class="btn-submit" [disabled]="loading || !acceptTerms">
            <span *ngIf="!loading">Crear cuenta {{ role === 'seller' ? 'vendedor' : 'gratis' }}</span>
            <span *ngIf="loading" class="spinner-btn"></span>
          </button>
        </form>

        <p class="auth-footer">
          ¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a>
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
    .auth-header { text-align: center; margin-bottom: 28px; }
    .auth-logo {
      font-size: 24px;
      font-weight: 800;
      color: white;
      text-decoration: none;
      display: inline-block;
      margin-bottom: 16px;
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
    .success-alert {
      background: rgba(16,185,129,0.15);
      border: 1px solid rgba(16,185,129,0.4);
      color: #10b981;
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 14px;
      margin-bottom: 20px;
    }
    .role-selector {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 24px;
    }
    .role-btn {
      background: #1a1a2e;
      border: 2px solid rgba(255,255,255,0.1);
      border-radius: 16px;
      padding: 16px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      transition: all 0.2s;
      color: white;
    }
    .role-btn span { font-size: 28px; }
    .role-btn strong { font-size: 14px; font-weight: 700; }
    .role-btn small { font-size: 12px; color: #8892b0; }
    .role-btn.active {
      border-color: #e94560;
      background: rgba(233,69,96,0.1);
    }
    .role-btn:hover { border-color: #e94560; }
    .form-group { margin-bottom: 16px; }
    .form-group label {
      display: block;
      color: #8892b0;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 6px;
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
    .terms {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 20px;
      margin-top: 4px;
    }
    .terms input { margin-top: 2px; accent-color: #e94560; }
    .terms label { color: #8892b0; font-size: 13px; line-height: 1.5; }
    .terms a { color: #e94560; text-decoration: none; }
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
    .auth-footer { text-align: center; color: #8892b0; font-size: 14px; margin-top: 24px; }
    .auth-footer a { color: #e94560; text-decoration: none; font-weight: 600; }
  `]
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  passwordConfirmation = '';
  role: 'buyer' | 'seller' = 'buyer';
  acceptTerms = false;
  loading = false;
  error = '';
  success = '';
  showPassword = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (this.password !== this.passwordConfirmation) {
      this.error = 'Las contraseñas no coinciden';
      return;
    }
    this.loading = true;
    this.error = '';

    this.authService.register({
      name: this.name,
      email: this.email,
      password: this.password,
      password_confirmation: this.passwordConfirmation,
      role: this.role
    }).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        this.error = err.error?.message || 'Error al crear la cuenta';
        this.loading = false;
      }
    });
  }
}