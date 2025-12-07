import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$: Observable<Product[]> = this.productsSubject.asObservable();

  constructor() { }

  setProducts(products: Product[]) {
    this.productsSubject.next(products);
  }

  getProducts(): Product[] {
    return this.productsSubject.getValue();
  }

  getProduct(id: number): Product | undefined {
    return this.productsSubject.getValue().find(p => p.id === id);
  }
}
