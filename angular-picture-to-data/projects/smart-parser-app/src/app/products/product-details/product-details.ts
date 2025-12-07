import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common'; // Import Location
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button'; // Import MatButtonModule

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule], // Add MatButtonModule here
  templateUrl: './product-details.html',
  styles: [`
    .product-details-container {
      padding: 20px;
      display: flex;
      flex-direction: column; /* Changed to column for button placement */
      align-items: center;
      gap: 20px; /* Add gap for spacing */
    }
    mat-card {
      max-width: 600px;
      width: 100%;
    }
    mat-card-content p {
      margin-bottom: 10px;
    }
  `]
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private location: Location // Inject Location service
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const productId = Number(params.get('id'));
      this.product = this.productService.getProduct(productId);
    });
  }

  goBack(): void {
    this.location.back();
  }
}
