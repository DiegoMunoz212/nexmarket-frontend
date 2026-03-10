import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart';
import { OrderService } from '../../../core/services/order';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <a routerLink="/cart" class="back-btn">← Volver al carrito</a>
        <h1>Finalizar compra</h1>
      </div>

      <!-- Pasos -->
      <div class="steps">
        <div class="step" [class.active]="currentStep >= 1" [class.done]="currentStep > 1">
          <div class="step-circle">{{ currentStep > 1 ? '✓' : '1' }}</div>
          <span>Envío</span>
        </div>
        <div class="step-line" [class.done]="currentStep > 1"></div>
        <div class="step" [class.active]="currentStep >= 2" [class.done]="currentStep > 2">
          <div class="step-circle">{{ currentStep > 2 ? '✓' : '2' }}</div>
          <span>Pago</span>
        </div>
        <div class="step-line" [class.done]="currentStep > 2"></div>
        <div class="step" [class.active]="currentStep >= 3">
          <div class="step-circle">3</div>
          <span>Confirmación</span>
        </div>
      </div>

      <div class="checkout-layout">
        <!-- Formularios -->
        <div class="checkout-form">

          <!-- Paso 1: Envío -->
          <div class="form-card" *ngIf="currentStep === 1">
            <h2>📦 Dirección de envío</h2>
            <div class="form-grid">
              <div class="form-group full">
                <label>Nombre completo</label>
                <input type="text" [(ngModel)]="shipping.name" class="form-input" placeholder="Tu nombre completo" />
              </div>
              <div class="form-group full">
                <label>Dirección</label>
                <input type="text" [(ngModel)]="shipping.street" class="form-input" placeholder="Calle, número, apartamento" />
              </div>
              <div class="form-group">
                <label>Ciudad</label>
                <input type="text" [(ngModel)]="shipping.city" class="form-input" placeholder="Ciudad" />
              </div>
              <div class="form-group">
                <label>Estado / Departamento</label>
                <input type="text" [(ngModel)]="shipping.state" class="form-input" placeholder="Estado" />
              </div>
              <div class="form-group">
                <label>País</label>
                <input type="text" [(ngModel)]="shipping.country" class="form-input" placeholder="País" />
              </div>
              <div class="form-group">
                <label>Código postal</label>
                <input type="text" [(ngModel)]="shipping.zip" class="form-input" placeholder="Código postal" />
              </div>
              <div class="form-group full">
                <label>Teléfono</label>
                <input type="tel" [(ngModel)]="shipping.phone" class="form-input" placeholder="+57 300 000 0000" />
              </div>
            </div>
            <button class="btn-next" (click)="nextStep()" [disabled]="!isShippingValid()">
              Continuar al pago →
            </button>
          </div>

          <!-- Paso 2: Pago -->
          <div class="form-card" *ngIf="currentStep === 2">
            <h2>💳 Método de pago</h2>

            <div class="payment-methods">
              <div
                class="payment-option"
                [class.selected]="paymentMethod === 'card'"
                (click)="paymentMethod = 'card'"
              >
                <span>💳</span>
                <div>
                  <strong>Tarjeta</strong>
                  <p>Crédito o débito</p>
                </div>
              </div>
              <div
                class="payment-option"
                [class.selected]="paymentMethod === 'paypal'"
                (click)="paymentMethod = 'paypal'"
              >
                <span>🅿️</span>
                <div>
                  <strong>PayPal</strong>
                  <p>Pago en línea</p>
                </div>
              </div>
              <div
                class="payment-option"
                [class.selected]="paymentMethod === 'transfer'"
                (click)="paymentMethod = 'transfer'"
              >
                <span>🏦</span>
                <div>
                  <strong>Transferencia</strong>
                  <p>Bancaria</p>
                </div>
              </div>
            </div>

            <div class="card-form" *ngIf="paymentMethod === 'card'">
              <div class="form-group full">
                <label>Número de tarjeta</label>
                <input type="text" [(ngModel)]="card.number" class="form-input" placeholder="1234 5678 9012 3456" maxlength="19" />
              </div>
              <div class="form-group full">
                <label>Nombre en la tarjeta</label>
                <input type="text" [(ngModel)]="card.name" class="form-input" placeholder="Como aparece en la tarjeta" />
              </div>
              <div class="form-group">
                <label>Vencimiento</label>
                <input type="text" [(ngModel)]="card.expiry" class="form-input" placeholder="MM/AA" maxlength="5" />
              </div>
              <div class="form-group">
                <label>CVV</label>
                <input type="text" [(ngModel)]="card.cvv" class="form-input" placeholder="123" maxlength="4" />
              </div>
            </div>

            <div class="paypal-info" *ngIf="paymentMethod === 'paypal'">
              <p>🔒 Serás redirigido a PayPal para completar el pago de forma segura.</p>
            </div>

            <div class="transfer-info" *ngIf="paymentMethod === 'transfer'">
              <p>🏦 Recibirás los datos bancarios por correo electrónico tras confirmar tu orden.</p>
            </div>

            <div class="form-actions">
              <button class="btn-back" (click)="currentStep = 1">← Volver</button>
              <button class="btn-next" (click)="placeOrder()" [disabled]="loading">
                <span *ngIf="!loading">Confirmar pedido ✓</span>
                <span *ngIf="loading" class="spinner-btn"></span>
              </button>
            </div>
          </div>

          <!-- Paso 3: Confirmación -->
          <div class="form-card success-card" *ngIf="currentStep === 3">
            <div class="success-icon">🎉</div>
            <h2>¡Pedido confirmado!</h2>
            <p>Tu orden <strong>#NX-{{ orderId }}</strong> fue procesada exitosamente.</p>
            <p class="success-sub">Recibirás un correo de confirmación con los detalles de tu pedido.</p>
            <div class="success-actions">
              <a routerLink="/" class="btn-next">Seguir comprando</a>
            </div>
          </div>

          <!-- Error -->
          <div class="error-alert" *ngIf="error">⚠️ {{ error }}</div>
        </div>

        <!-- Resumen -->
        <div class="order-summary">
          <h2>Tu pedido</h2>
          <div class="summary-items">
            <div class="summary-item" *ngFor="let item of cartService.items()">
              <div class="summary-item-info">
                <span class="summary-item-name">{{ item.product.name }}</span>
                <span class="summary-item-qty">x{{ item.quantity }}</span>
              </div>
              <span class="summary-item-price">
                \${{ ((item.product.discount_price ?? item.product.price) * item.quantity) | number:'1.0-0' }}
              </span>
            </div>
          </div>
          <div class="summary-divider"></div>
          <div class="summary-line">
            <span>Subtotal</span>
            <span>\${{ cartService.total() | number:'1.0-0' }}</span>
          </div>
          <div class="summary-line">
            <span>Envío</span>
            <span class="free">{{ cartService.total() > 50 ? 'GRATIS' : '\$9.99' }}</span>
          </div>
          <div class="summary-total">
            <span>Total</span>
            <span>\${{ getTotal() | number:'1.0-0' }}</span>
          </div>
          <div class="security-badges">
            <span>🔒 SSL</span>
            <span>✅ Garantizado</span>
            <span>🚚 Tracking</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 24px;
    }
    .page-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 40px;
    }
    .back-btn {
      color: #8892b0;
      text-decoration: none;
      font-size: 14px;
      transition: color 0.2s;
    }
    .back-btn:hover { color: white; }
    .page-header h1 { font-size: 28px; font-weight: 900; color: white; }
    .steps {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0;
      margin-bottom: 48px;
    }
    .step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .step-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 2px solid rgba(255,255,255,0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #8892b0;
      font-size: 15px;
      font-weight: 700;
      transition: all 0.3s;
    }
    .step.active .step-circle {
      border-color: #e94560;
      background: #e94560;
      color: white;
    }
    .step.done .step-circle {
      border-color: #10b981;
      background: #10b981;
      color: white;
    }
    .step span { color: #8892b0; font-size: 13px; font-weight: 600; }
    .step.active span { color: white; }
    .step-line {
      width: 80px;
      height: 2px;
      background: rgba(255,255,255,0.1);
      margin: 0 8px;
      margin-bottom: 20px;
      transition: background 0.3s;
    }
    .step-line.done { background: #10b981; }
    .checkout-layout {
      display: grid;
      grid-template-columns: 1fr 360px;
      gap: 32px;
      align-items: start;
    }
    .form-card {
      background: #16213e;
      border-radius: 24px;
      padding: 32px;
      border: 1px solid rgba(255,255,255,0.05);
    }
    .form-card h2 { color: white; font-size: 20px; font-weight: 800; margin-bottom: 24px; }
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 28px;
    }
    .form-group { display: flex; flex-direction: column; gap: 6px; }
    .form-group.full { grid-column: 1 / -1; }
    .form-group label {
      color: #8892b0;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .form-input {
      padding: 12px 16px;
      background: #1a1a2e;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px;
      color: white;
      font-size: 15px;
      outline: none;
      transition: border-color 0.2s;
    }
    .form-input:focus { border-color: #e94560; }
    .form-input::placeholder { color: #4a5568; }
    .payment-methods {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 24px;
    }
    .payment-option {
      background: #1a1a2e;
      border: 2px solid rgba(255,255,255,0.1);
      border-radius: 16px;
      padding: 16px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: all 0.2s;
    }
    .payment-option:hover { border-color: #e94560; }
    .payment-option.selected { border-color: #e94560; background: rgba(233,69,96,0.1); }
    .payment-option span { font-size: 24px; }
    .payment-option strong { display: block; color: white; font-size: 13px; }
    .payment-option p { color: #8892b0; font-size: 11px; margin: 0; }
    .card-form {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 24px;
    }
    .card-form .form-group:first-child,
    .card-form .form-group:nth-child(2) { grid-column: 1 / -1; }
    .paypal-info, .transfer-info {
      background: rgba(255,255,255,0.05);
      border-radius: 12px;
      padding: 16px;
      color: #8892b0;
      font-size: 14px;
      margin-bottom: 24px;
    }
    .form-actions { display: flex; gap: 12px; }
    .btn-next {
      flex: 1;
      padding: 14px 28px;
      background: #e94560;
      color: white;
      border: none;
      border-radius: 14px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 50px;
      text-decoration: none;
      text-align: center;
    }
    .btn-next:hover:not(:disabled) { background: #c73652; }
    .btn-next:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-back {
      padding: 14px 24px;
      background: transparent;
      color: #8892b0;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 14px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-back:hover { color: white; border-color: rgba(255,255,255,0.3); }
    .spinner-btn {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .success-card { text-align: center; padding: 60px 32px; }
    .success-icon { font-size: 72px; margin-bottom: 20px; }
    .success-card h2 { font-size: 28px; color: white; margin-bottom: 12px; }
    .success-card p { color: #8892b0; font-size: 16px; margin-bottom: 8px; }
    .success-sub { font-size: 14px; margin-bottom: 32px; }
    .success-actions { display: flex; justify-content: center; }
    .success-actions .btn-next { flex: none; padding: 14px 40px; }
    .error-alert {
      background: rgba(233,69,96,0.15);
      border: 1px solid rgba(233,69,96,0.4);
      color: #e94560;
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 14px;
      margin-top: 16px;
    }
    .order-summary {
      background: #16213e;
      border-radius: 24px;
      padding: 28px;
      border: 1px solid rgba(255,255,255,0.05);
      position: sticky;
      top: 160px;
    }
    .order-summary h2 { color: white; font-size: 18px; font-weight: 800; margin-bottom: 20px; }
    .summary-items { display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px; }
    .summary-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .summary-item-info { display: flex; flex-direction: column; gap: 2px; }
    .summary-item-name { color: white; font-size: 13px; font-weight: 500; }
    .summary-item-qty { color: #8892b0; font-size: 12px; }
    .summary-item-price { color: #e94560; font-size: 14px; font-weight: 700; white-space: nowrap; }
    .summary-divider { height: 1px; background: rgba(255,255,255,0.05); margin: 16px 0; }
    .summary-line {
      display: flex;
      justify-content: space-between;
      color: #8892b0;
      font-size: 14px;
      padding: 8px 0;
    }
    .free { color: #10b981; font-weight: 700; }
    .summary-total {
      display: flex;
      justify-content: space-between;
      color: white;
      font-size: 20px;
      font-weight: 900;
      padding: 16px 0 0;
      border-top: 1px solid rgba(255,255,255,0.08);
      margin-top: 8px;
    }
    .security-badges {
      display: flex;
      justify-content: space-around;
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid rgba(255,255,255,0.05);
      color: #8892b0;
      font-size: 12px;
    }
    @media (max-width: 768px) {
      .checkout-layout { grid-template-columns: 1fr; }
      .order-summary { position: static; }
      .payment-methods { grid-template-columns: 1fr; }
      .form-grid { grid-template-columns: 1fr; }
      .card-form { grid-template-columns: 1fr; }
    }
  `]
})
export class CheckoutComponent implements OnInit {
  currentStep = 1;
  loading = false;
  error = '';
  orderId = 0;
  paymentMethod: 'card' | 'paypal' | 'transfer' = 'card';

  shipping = {
    name: '', street: '', city: '',
    state: '', country: '', zip: '', phone: ''
  };

  card = { number: '', name: '', expiry: '', cvv: '' };

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.currentUser();
    if (user) this.shipping.name = user.name;
  }

  isShippingValid(): boolean {
    return !!(this.shipping.name && this.shipping.street &&
              this.shipping.city && this.shipping.country);
  }

  nextStep(): void {
    if (this.currentStep === 1 && this.isShippingValid()) {
      this.currentStep = 2;
    }
  }

  getTotal(): number {
    const shipping = this.cartService.total() > 50 ? 0 : 9.99;
    return this.cartService.total() + shipping;
  }

  placeOrder(): void {
    this.loading = true;
    this.error   = '';

    const items = this.cartService.items().map(item => ({
      product_id: item.product.id,
      quantity:   item.quantity,
      unit_price: item.product.discount_price ?? item.product.price
    }));

    const address = `${this.shipping.street}, ${this.shipping.city}, ${this.shipping.state}, ${this.shipping.country}`;

    const orderData = {
      items,
      shipping_address: address,
      payment_method:   this.paymentMethod,
      subtotal:         this.cartService.total(),
      shipping_cost:    this.cartService.total() > 50 ? 0 : 9.99,
      total:            this.getTotal(),
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (res: any) => {
        this.orderId      = res.data?.id || res.id || Math.floor(Math.random() * 9000 + 1000);
        this.currentStep  = 3;
        this.loading      = false;
        this.cartService.clear();
      },
      error: (err) => {
        this.error   = err.error?.message || 'Error al procesar el pedido. Intenta nuevamente.';
        this.loading = false;
      }
    });
  }
}