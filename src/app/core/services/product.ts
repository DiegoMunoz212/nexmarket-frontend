import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, ProductFilters } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProducts(filters?: ProductFilters): Observable<any> {
    let params = new HttpParams();
    if (filters) {
      if (filters.category) params = params.set('category', filters.category);
      if (filters.search)   params = params.set('search', filters.search);
      if (filters.min_price) params = params.set('min_price', filters.min_price);
      if (filters.max_price) params = params.set('max_price', filters.max_price);
      if (filters.sort)     params = params.set('sort', filters.sort);
      if (filters.page)     params = params.set('page', filters.page);
    }
    return this.http.get<any>(`${this.apiUrl}/products`, { params });
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  getFeatured(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products/featured`);
  }

  getPopular(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products/popular`);
  }

  getCategories(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/categories`);
  }
}