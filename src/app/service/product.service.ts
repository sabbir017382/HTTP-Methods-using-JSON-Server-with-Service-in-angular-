import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  create(data: Product) {
    return this.http.post<Product>(this.apiUrl, data);
  }

  update(id: any, data: Product) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  delete(id: any) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
