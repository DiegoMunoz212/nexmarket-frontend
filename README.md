# NexMarket Frontend — Angular SPA

## Stack
- **Framework:** Angular (NgModule clásico, standalone components)
- **Estilos:** Tailwind CSS v4 + CSS-in-component
- **UI:** Angular Material + Animations
- **Auth:** Laravel Sanctum via tokens (localStorage)
- **HTTP:** HttpClient + Interceptor de autenticación

---

## Levantar el proyecto

```bash
# Requiere el backend corriendo en :8000
cd ~/projects/nexmarket/nexmarket-frontend
ng serve
# Frontend disponible en http://localhost:4200
```

---

## Estructura de rutas

| Ruta | Componente | Guard |
|------|-----------|-------|
| `/` | HomeComponent | — |
| `/login` | LoginComponent | guestGuard |
| `/register` | RegisterComponent | guestGuard |
| `/products` | ProductListComponent | — |
| `/products/:id` | ProductDetailComponent | — |
| `/cart` | CartComponent | — |
| `/checkout` | CheckoutComponent | authGuard |
| `/dashboard` | DashboardComponent | authGuard |
| `/orders` | OrdersComponent | authGuard |
| `/messages` | MessagesComponent | authGuard |
| `/profile` | ProfileComponent | authGuard |

---

## Estructura de carpetas

```
src/app/
├── core/
│   ├── guards/
│   │   ├── auth-guard.ts          ✅ Redirige a /login si no autenticado
│   │   └── guest-guard.ts         ✅ Redirige a / si ya autenticado
│   ├── interceptors/
│   │   └── auth-interceptor.ts    ✅ Agrega Bearer token a cada request
│   ├── models/
│   │   ├── user.ts                ✅
│   │   ├── product.ts             ✅
│   │   ├── order.ts               ✅
│   │   └── category.ts            ✅
│   └── services/
│       ├── auth.ts                ✅ Login, register, logout, currentUser()
│       ├── product.ts             ✅ getProducts, getProduct, getFeatured, getPopular
│       ├── cart.ts                ✅ addItem, removeItem, clearCart (localStorage)
│       └── order.ts               ✅ createOrder, getOrders
├── features/
│   ├── auth/
│   │   ├── login/login.ts         ✅ Formulario login con validación
│   │   └── register/register.ts   ✅ Formulario registro
│   ├── home/home/home.ts          ✅ Hero + categorías + destacados + populares
│   ├── products/
│   │   ├── product-list/          ✅ Filtros por categoría, precio, búsqueda, orden
│   │   └── product-detail/        ✅ Detalle, galería, reviews, agregar al carrito
│   ├── cart/cart/cart.ts          ✅ Lista items, cantidades, total, vaciar
│   ├── checkout/checkout/         ✅ Formulario dirección + cupón de descuento
│   ├── dashboard/dashboard.ts     ✅ Stats vendedor, tabla productos, órdenes recientes
│   ├── orders/orders.ts           ✅ Historial de órdenes del usuario
│   ├── messages/messages.ts       ✅ Lista de conversaciones
│   └── profile/profile.ts         ✅ Info del usuario, cerrar sesión
└── shared/components/
    ├── navbar/navbar.ts           ✅ Links nav, badge carrito, menú usuario
    ├── footer/footer.ts           ✅
    └── product-card/product-card.ts ✅ Card con precio, descuento, agregar al carrito
```

---

## Variables de entorno

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api'
};
```

---

## Usuarios de prueba

| Email | Password | Rol |
|-------|----------|-----|
| admin@nexmarket.com | password123 | Admin |
| techstore@nexmarket.com | password123 | Seller |
| maria@test.com | password123 | Buyer |
| carlos@test.com | password123 | Buyer |

---

## Lo que está implementado ✅

- Autenticación completa (login / register / logout / guards)
- Interceptor HTTP que agrega el token automáticamente
- Catálogo de productos con filtros (categoría, precio, búsqueda, orden)
- Detalle de producto con imágenes, reviews, stock, vendedor
- Carrito de compras persistente en localStorage
- Checkout con dirección de envío y validación de cupones
- Dashboard del vendedor con estadísticas, productos y órdenes
- Historial de órdenes del comprador
- Lista de conversaciones/mensajes
- Perfil de usuario
- Detección de cambios manual (`ChangeDetectorRef`) en todos los componentes

---

## Pendientes para implementar 🔧

### Alta prioridad
- [ ] **Navbar actualizado** — agregar links a `/dashboard`, `/orders`, `/messages`, `/profile` cuando el usuario está autenticado
- [ ] **Paginación** en product-list (el backend ya la soporta: `page`, `per_page`)
- [ ] **Imágenes de productos** — subida de imágenes reales (actualmente usa placeholders)
- [ ] **Gestión de productos del vendedor** — CRUD completo: crear, editar, pausar, eliminar productos desde el dashboard
- [ ] **Detalle de orden** — vista `/orders/:id` con items, estado, tracking

### Media prioridad
- [ ] **Chat de mensajes** — vista de conversación individual con mensajería en tiempo real (el backend ya tiene el endpoint `/conversations`)
- [ ] **Edición de perfil** — formulario para actualizar nombre, teléfono, contraseña
- [ ] **Reviews** — formulario para dejar reseña en un producto comprado
- [ ] **Wishlist / favoritos** — guardar productos para después
- [ ] **Notificaciones** — sistema de alertas para nuevas órdenes, mensajes

### Baja prioridad / Mejoras
- [ ] **Modo admin** — panel de administración para gestionar usuarios, categorías, productos
- [ ] **Búsqueda global** en navbar con sugerencias en tiempo real
- [ ] **Comparador de productos**
- [ ] **PWA** — hacer la app instalable en móvil
- [ ] **Tests unitarios** con Jasmine/Karma
- [ ] **Lazy loading de imágenes** con IntersectionObserver
- [ ] **Skeleton loaders** en lugar de spinners
- [ ] **Internacionalización (i18n)** — soporte multi-idioma
- [ ] **SEO** — meta tags dinámicos con Angular Universal (SSR)

### Bugs conocidos
- [ ] Confirmar que el fix de un solo click en categorías funciona correctamente tras `ChangeDetectorRef`
- [ ] Limpiar `console.log` de debug en product-detail
- [ ] El dashboard muestra todos los productos (no solo los del vendedor logueado) — requiere endpoint `/my-products` en el backend

---

## Comandos útiles

```bash
# Compilar para producción
ng build --configuration production

# Verificar errores de TypeScript
ng build --configuration development 2>&1 | grep "ERROR"

# Generar nuevo componente
ng generate component features/nombre-componente --standalone

# Generar nuevo servicio
ng generate service core/services/nombre-servicio
```
