import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../product.service';
import { catchError, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductList implements OnInit {

   private http = inject(HttpClient);

  products$: Observable<Product[]>;
  error = false;

  ngOnInit(): void {
    
  }
  constructor() {
    this.products$ = this.http.get<Product[]>('http://localhost:8081/products').pipe(
      catchError(err => {
        console.error('Error loading products:', err);
        this.error = true;
        return of([]); // return empty list on error 
      })
    );
  }
  
}
