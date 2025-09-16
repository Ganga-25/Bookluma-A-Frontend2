import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiResponse, wishlistItem } from '../../authenticationmodule/interfaces/auth';
import { ProductService } from '../../admin/product-management/product.service';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, MatSnackBarModule],
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent {

  wishlistItems: wishlistItem[] = [];

  constructor(
    private productservice: ProductService,
    private route: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.productservice.getWishlist().subscribe({
      next: (wish: ApiResponse<wishlistItem[]>) => {
        if (wish.statusCode === 200 && wish.data) {
          this.wishlistItems = wish.data.map(item => ({
            ...item,
            image: item.uploadimage && item.uploadimage.length > 0
              ? `${environment.imageUrl}${item.uploadimage[0]}`
              : 'assets/images/no-image.png'
          }));
        }
      },
      error: (err) => console.error('Failed to fetch wishlist items:', err)
    });
  }

  removeFromWishlist(productId: number) {
    const token = localStorage.getItem('token');
    if (!token) {
      this.route.navigate(['/login']);
      return;
    }

    this.productservice.addToWishlist(productId).subscribe({
      next: (res) => {
        this.snackBar.open(res.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
        // Remove item from local array for instant UI update
        this.wishlistItems = this.wishlistItems.filter(item => item.productId !== productId);
      },
      error: (err) => {
        this.snackBar.open('Something went wrong', 'Close', { duration: 3000 });
      }
    });
  }

  goToDetails(productId: string | number) {
  const id = Number(productId);
  this.route.navigate(['/product', id]);
}
}
