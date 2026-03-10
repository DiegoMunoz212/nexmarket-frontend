import { Component, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth';
import { CartService } from '../../../core/services/cart';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <!-- Logo -->
        <a routerLink="/" class="nav-logo">
          <span class="logo-icon">🛒</span>
          <span class="logo-text">Nex<span class="logo-accent">Market</span></span>
        </a>

        <!-- Search -->
        <div class="nav-search">
          <input
            type="text"
            placeholder="Buscar productos..."
            class="search-input"
            (keyup.enter)="onSearch($event)"
          />
          <button class="search-btn">🔍</button>
        </div>

        <!-- Actions -->
        <div class="nav-actions">
          <a routerLink="/cart" class="nav-cart">
            <span class="cart-icon">🛒</span>
            <span class="cart-badge" *ngIf="cartCount() > 0">{{ cartCount() }}</span>
          </a>

          <ng-container *ngIf="!isLoggedIn(); else loggedIn">
            <a routerLink="/login" class="btn-nav-login">Iniciar Sesión</a>
            <a routerLink="/register" class="btn-nav-register">Registrarse</a>
          </ng-container>

          <ng-template #loggedIn>
            <div class="nav-user">
              <span class="user-name">{{ userName() }}</span>
              <button class="btn-logout" (click)="logout()">Salir</button>
            </div>
          </ng-template>
        </div>
      </div>

      <!-- Categories bar -->
      <div class="nav-categories">
        <div class="categories-container">
          <a routerLink="/products" class="cat-link">Todos</a>
          <a routerLink="/products" [queryParams]="{category: 1}"  class="cat-link">💻 Electrónica</a>
          <a routerLink="/products" [queryParams]="{category: 7}"  class="cat-link">👟 Moda</a>
          <a routerLink="/products" [queryParams]="{category: 13}" class="cat-link">🏠 Hogar</a>
          <a routerLink="/products" [queryParams]="{category: 18}" class="cat-link">⚽ Deportes</a>
          <a routerLink="/products" [queryParams]="{category: 23}" class="cat-link">🎮 Gaming</a>
          <a routerLink="/products" [queryParams]="{category: 28}" class="cat-link">📚 Libros</a>
          <a routerLink="/products" [queryParams]="{category: 33}" class="cat-link">💄 Belleza</a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: #1a1a2e;
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 20px rgba(0,0,0,0.3);
    }
    .nav-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
      height: 70px;
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .nav-logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      flex-shrink: 0;
    }
    .logo-icon { font-size: 28px; }
    .logo-text {
      font-size: 22px;
      font-weight: 800;
      color: white;
      letter-spacing: -0.5px;
    }
    .logo-accent { color: #e94560; }
    .nav-search {
      flex: 1;
      display: flex;
      max-width: 500px;
    }
    .search-input {
      flex: 1;
      padding: 10px 16px;
      border: none;
      border-radius: 25px 0 0 25px;
      font-size: 14px;
      outline: none;
      background: #16213e;
      color: white;
    }
    .search-input::placeholder { color: #8892b0; }
    .search-btn {
      padding: 10px 16px;
      background: #e94560;
      border: none;
      border-radius: 0 25px 25px 0;
      cursor: pointer;
      font-size: 16px;
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-left: auto;
    }
    .nav-cart {
      position: relative;
      font-size: 24px;
      text-decoration: none;
      cursor: pointer;
    }
    .cart-badge {
      position: absolute;
      top: -8px;
      right: -8px;
      background: #e94560;
      color: white;
      font-size: 11px;
      font-weight: 700;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .btn-nav-login {
      color: white;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      padding: 8px 16px;
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.3);
      transition: all 0.2s;
    }
    .btn-nav-login:hover { background: rgba(255,255,255,0.1); }
    .btn-nav-register {
      background: #e94560;
      color: white;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      padding: 8px 20px;
      border-radius: 20px;
      transition: all 0.2s;
    }
    .btn-nav-register:hover { background: #c73652; }
    .nav-user {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .user-name {
      color: white;
      font-size: 14px;
      font-weight: 500;
    }
    .btn-logout {
      background: transparent;
      border: 1px solid #e94560;
      color: #e94560;
      padding: 6px 14px;
      border-radius: 20px;
      cursor: pointer;
      font-size: 13px;
      transition: all 0.2s;
    }
    .btn-logout:hover { background: #e94560; color: white; }
    .nav-categories {
      background: #16213e;
      border-top: 1px solid rgba(255,255,255,0.05);
    }
    .categories-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
      display: flex;
      gap: 8px;
      overflow-x: auto;
    }
    .cat-link {
      color: #8892b0;
      text-decoration: none;
      font-size: 13px;
      font-weight: 500;
      padding: 10px 14px;
      white-space: nowrap;
      transition: color 0.2s;
      border-bottom: 2px solid transparent;
    }
    .cat-link:hover {
      color: white;
      border-bottom-color: #e94560;
    }
  `]
})
export class NavbarComponent {
  cartCount = computed(() => this.cartService.count());

  constructor(private authService: AuthService, private cartService: CartService) {}
  isLoggedIn = () => this.authService.isLoggedIn();
  userName = computed(() => this.authService.currentUser()?.name ?? '');

  logout(): void {
    this.authService.logout();
  }

  onSearch(event: any): void {
    console.log('search:', event.target.value);
  }
}