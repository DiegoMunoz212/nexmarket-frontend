import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">🛒 Nex<span>Market</span></div>
            <p>El marketplace más completo para comprar y vender en Latinoamérica.</p>
            <div class="social-links">
              <a href="#" class="social-link">📘</a>
              <a href="#" class="social-link">📸</a>
              <a href="#" class="social-link">🐦</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Comprar</h4>
            <a routerLink="/products">Todos los productos</a>
            <a routerLink="/products" [queryParams]="{category: 1}">Electrónica</a>
            <a routerLink="/products" [queryParams]="{category: 5}">Gaming</a>
            <a routerLink="/products" [queryParams]="{sort: 'popular'}">Más vendidos</a>
          </div>
          <div class="footer-col">
            <h4>Vender</h4>
            <a routerLink="/register">Crear cuenta vendedor</a>
            <a routerLink="/">Centro de ayuda</a>
            <a routerLink="/">Políticas</a>
          </div>
          <div class="footer-col">
            <h4>Contacto</h4>
            <p>📧 soporte&#64;nexmarket.com</p>
            <p>📞 +57 300 000 0001</p>
            <p>🕐 Lun-Vie 8am-6pm</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 NexMarket. Todos los derechos reservados.</p>
          <p>Hecho con ❤️ en Latinoamérica</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1a1a2e;
      color: #8892b0;
      margin-top: auto;
    }
    .footer-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 48px 24px 24px;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 40px;
      margin-bottom: 40px;
    }
    .footer-logo {
      font-size: 22px;
      font-weight: 800;
      color: white;
      margin-bottom: 12px;
    }
    .footer-logo span { color: #e94560; }
    .footer-brand p {
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 16px;
    }
    .social-links { display: flex; gap: 12px; }
    .social-link {
      font-size: 20px;
      text-decoration: none;
      transition: transform 0.2s;
    }
    .social-link:hover { transform: scale(1.2); }
    .footer-col h4 {
      color: white;
      font-size: 15px;
      font-weight: 600;
      margin-bottom: 16px;
    }
    .footer-col a, .footer-col p {
      display: block;
      color: #8892b0;
      text-decoration: none;
      font-size: 14px;
      margin-bottom: 8px;
      transition: color 0.2s;
    }
    .footer-col a:hover { color: #e94560; }
    .footer-bottom {
      border-top: 1px solid rgba(255,255,255,0.08);
      padding-top: 24px;
      display: flex;
      justify-content: space-between;
      font-size: 13px;
    }
    @media (max-width: 768px) {
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .footer-bottom { flex-direction: column; gap: 8px; }
    }
  `]
})
export class FooterComponent {}