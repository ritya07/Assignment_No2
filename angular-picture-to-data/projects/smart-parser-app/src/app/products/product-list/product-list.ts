import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product.model';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatGridListModule,
    MatCardModule
  ],
  templateUrl: './product-list.html',
  styles: [`
    .product-list-container {
      padding: 20px;
    }
    table {
      width: 100%;
    }

    .mat-form-field {
      font-size: 14px;
      width: 100%;
    }

    .mat-row:hover {
      background-color: #f5f5f5;
      cursor: pointer;
    }

    .view-toggle {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 10px;
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
    }

    .product-card {
      cursor: pointer;
    }

    .summary-cards {
      display: flex;
      justify-content: space-around;
      margin-bottom: 20px;
      gap: 20px;
    }
    .summary-card {
      flex: 1;
      text-align: center;
    }
  `]
})
export class ProductListComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['id', 'name', 'category', 'quantity', 'price'];
  dataSource = new MatTableDataSource<Product>();
  isGridView: boolean = false;

  totalProducts: number = 0;
  inventoryValue: number = 0;
  numberOfCategories: number = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private productService: ProductService, private router: Router) { }

  ngOnInit(): void {
    this.productService.products$.subscribe(products => {
      this.dataSource.data = products;
      this.updateSummary();
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    // Update summary when filter changes
    this.dataSource.filterPredicate = (data: Product, filter: string) => {
      const dataStr = Object.values(data).join(' ').toLowerCase();
      return dataStr.indexOf(filter) !== -1;
    };
    this.dataSource.sortData = (data: Product[], sort: MatSort): Product[] => {
      const active = sort.active;
      const direction = sort.direction;
      if (!active || direction === '') {
        return data;
      }
      return data.sort((a, b) => {
        const isAsc = direction === 'asc';
        switch (active) {
          case 'id': return compare(a.id, b.id, isAsc);
          case 'name': return compare(a.name, b.name, isAsc);
          case 'category': return compare(a.category, b.category, isAsc);
          case 'quantity': return compare(a.quantity, b.quantity, isAsc);
          case 'price': return compare(a.price, b.price, isAsc);
          default: return 0;
        }
      });
    };
    this.dataSource.connect().subscribe(() => this.updateSummary());
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
    // Summary will be updated by the dataSource.connect() subscription
  }

  onRowClick(product: Product) {
    this.router.navigate(['/products', product.id]);
  }

  toggleView(): void {
    this.isGridView = !this.isGridView;
  }

  downloadCSV(): void {
    const header = this.displayedColumns.join(',');
    const rows = this.dataSource.filteredData.map(product => 
      this.displayedColumns.map(col => product[col as keyof Product]).join(',')
    );
    const csv = [header, ...rows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'products.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  private updateSummary(): void {
    const filteredProducts = this.dataSource.filteredData;
    this.totalProducts = filteredProducts.length;
    this.inventoryValue = filteredProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    const categories = new Set(filteredProducts.map(product => product.category || 'Uncategorized'));
    this.numberOfCategories = categories.size;
  }
}

function compare(a: string | number | undefined, b: string | number | undefined, isAsc: boolean) {
  return ((a || 0) < (b || 0) ? -1 : 1) * (isAsc ? 1 : -1);
}
