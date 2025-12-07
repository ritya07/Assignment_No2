import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'; // Import MatProgressSpinnerModule
import { OcrService } from '../../services/ocr'; // Import OcrService
import { ProductService } from '../../services/product'; // Import ProductService
import { Router } from '@angular/router'; // Import Router

@Component({
  selector: 'app-image-to-data',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatProgressSpinnerModule, // Add MatProgressSpinnerModule
  ],
  templateUrl: './image-to-data.html',
  styles: [`
    .image-to-data-container {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      align-items: center;
    }
    .loading-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
  `],
})
export class ImageToDataComponent {
  selectedFile: File | null = null;
  loading: boolean = false;
  errorMessage: string | null = null;

  constructor(
    private ocrService: OcrService,
    private productService: ProductService,
    private router: Router
  ) { }

  onFileSelected(event: Event) {
    const element = event.currentTarget as HTMLInputElement;
    let fileList: FileList | null = element.files;
    if (fileList && fileList.length > 0) {
      this.selectedFile = fileList[0];
      this.errorMessage = null; // Clear previous errors
    }
  }

  async convertImageToData() {
    if (!this.selectedFile) {
      this.errorMessage = 'Please select an image file.';
      return;
    }

    this.loading = true;
    this.errorMessage = null;

    try {
      const products = await this.ocrService.processImage(this.selectedFile);
      this.productService.setProducts(products);
      this.router.navigate(['/products']);
    } catch (error) {
      console.error('Error processing image:', error);
      this.errorMessage = 'Failed to process image. Please try again.';
    } finally {
      this.loading = false;
    }
  }
}
