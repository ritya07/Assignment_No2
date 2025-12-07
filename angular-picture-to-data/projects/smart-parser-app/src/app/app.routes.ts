import { Routes } from '@angular/router';
import { ProductListComponent } from './products/product-list/product-list';
import { ProductDetailsComponent } from './products/product-details/product-details';
import { ImageToDataComponent } from './image-to-data/image-to-data'; // Import ImageToDataComponent

export const routes: Routes = [
    { path: 'image-to-data', component: ImageToDataComponent }, // New route for image upload
    { path: 'products', component: ProductListComponent },
    { path: 'products/:id', component: ProductDetailsComponent },
    { path: '', redirectTo: '/image-to-data', pathMatch: 'full' }, // Redirect empty path to image-to-data
    { path: '**', redirectTo: '/image-to-data' } // Wildcard route for any other path
];
