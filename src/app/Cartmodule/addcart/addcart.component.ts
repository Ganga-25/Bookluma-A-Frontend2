import { Component } from '@angular/core';
import { cartItems, CartItemApi, ApiResponse } from '../../authenticationmodule/interfaces/auth';
import { AuthService } from '../../authenticationmodule/service/auth.service';
import { DecimalPipe, NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-addcart',
  standalone: true,
  imports: [NgIf, NgFor, DecimalPipe],
  templateUrl: './addcart.component.html',
  styleUrl: './addcart.component.css'
})
export class AddcartComponent {
  cartItems: cartItems[] = [];
  subtotal: number = 0;

  constructor(private authService: AuthService, private router: Router) {}

ngOnInit() {
  const userId = localStorage.getItem('userId');
  if (!userId) {
    console.log('UserId not found in localStorage.');
    return;
  }

 this.authService.getCartItems().subscribe({
  next: (cart: cartItems[]) => {
    console.log("Cart Items:", cart);

    this.cartItems = cart.map((item: any) => ({
      ...item,
      image: item.uploadimage && item.uploadimage.length > 0
        ? `${environment.imageUrl}${item.uploadimage[0]}`
        : 'assets/images/no-image.png'
    }));

    this.calculateTotal();
  },
  error: (err) => console.error('Failed to fetch cart items:', err)
});

}



  calculateTotal() {
    this.subtotal = this.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

deleteCartItems(productId: number) {
  const userId = localStorage.getItem('userId');
  if (!userId) return;

  this.authService.deleteCartItem(productId, Number(userId)).subscribe({
    next: () => {
      this.cartItems = this.cartItems.filter(item => item.productId !== productId);
      this.calculateTotal();
    },
    error: (err) => console.error('Failed to delete cart item:', err)
  });
}



  gotoCheckout() {
    this.router.navigate(['/checkout'], { state: { totalPrice: this.subtotal } });
  }

goToDetails(productId: string | number) {
  const id = Number(productId);
  this.router.navigate(['/product', id]);
}

}
