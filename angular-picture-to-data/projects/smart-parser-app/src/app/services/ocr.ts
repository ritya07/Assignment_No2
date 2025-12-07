import { Injectable } from '@angular/core';
import { Product } from '../models/product.model'; // Import Product interface

@Injectable({
  providedIn: 'root',
})
export class OcrService {

  constructor() { }

  // Simulate OCR process with mock data
  processImage(file: File): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockProducts: Product[] = [
          {
            id: 1,
            name: 'Rice',
            category: 'Groceries',
            quantity: 5,
            price: 30,
            description: 'Basmati Rice 1kg',
          },
          {
            id: 2,
            name: 'Urad Dal',
            category: 'Groceries',
            quantity: 3,
            price: 36,
            description: 'Split Black Lentils',
          },
          {
            id: 3,
            name: 'Wheat flour',
            category: 'Groceries',
            quantity: 5,
            price: 9,
            description: 'Whole Wheat Flour',
          },
          {
            id: 4,
            name: 'Mustard oil',
            category: 'Cooking Oil',
            quantity: 2,
            price: 45,
            description: 'Pure Mustard Oil 1 Litre',
          },
          {
            id: 5,
            name: 'Surf',
            category: 'Household',
            quantity: 2,
            price: 30,
            description: 'Detergent Powder',
          },
        ];
        resolve(mockProducts);
      }, 2000); // Simulate 2 seconds of processing time
    });
  }
}
