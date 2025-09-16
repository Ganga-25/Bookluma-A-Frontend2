import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../authenticationmodule/service/auth.service';
import { ApiResponse, CartItemDTO, Products } from '../../authenticationmodule/interfaces/auth';
import { NgIf } from '@angular/common';
import jwt_decode from 'jwt-decode';
import { ProductService } from '../../admin/product-management/product.service';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-productdetails',
  standalone: true,
   imports: [NgIf] ,
  templateUrl: './productdetails.component.html',
  styleUrls: ['./productdetails.component.css']
})
export class ProductdetailsComponent {
  id!: string;
  product!: Products | undefined;
  quantity: number = 1;

  constructor(
    private route: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private productService:ProductService,
     private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.id = this.activatedRoute.snapshot.paramMap.get('id')!;
    this.authService.getproduct().subscribe((data: Products[]) => {
      this.product = data.find(p => p.id.toString() === this.id);
    });
  }
handleQuantity(action: 'plus' | 'min') {
    if (action === 'plus' && this.quantity < 20) this.quantity += 1;
    if (action === 'min' && this.quantity > 1) this.quantity -= 1;

    this.updateCart();
  }

   

  updateCart() {
       if (!this.product) return;  

    const userId = Number(localStorage.getItem('userId')); // or get from auth service
    const cartItemDTO: CartItemDTO = {
      productId: this.product.id,
      quantity: this.quantity
    };

    this.authService.updateCartItem(cartItemDTO).subscribe({
      next: (res: ApiResponse<string>) => {
        if (res.statusCode === 200) {
          console.log(res.message); // success message
          // Optionally, refresh the cart list here
        } else {
          console.warn(res.message);
        }
      },
      error: (err) => {
        console.error('Error updating cart item:', err);
      }
    });
  }




  addToCart() {
    const token = localStorage.getItem('token');
    if (!token) {
      this.route.navigate(['/login']);
      return;
    }

    if (this.product) {
      const payload = { productId: this.product.id, quantity: this.quantity };
      this.authService.addToCart(payload).subscribe({
        next: () => this.route.navigate(['/addcart']),
        error: (err) => {
          if (err.status === 400) alert(err.error.message || 'Not enough stock');
          else if (err.status === 401) this.route.navigate(['/login']);
          else console.error(err);
        }
      });
    }
  }

  addToWishlist(){
    const token=localStorage.getItem('token');
    if(!token){
      this.route.navigate(['/login']);
      return;
    }

    if(this.product){
      this.productService.addToWishlist(this.product.id).subscribe({
        next:(res)=>{
            this.snackBar.open(res.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
       
        },
        error: (err) => {
         this.snackBar.open('Something went wrong', 'Close', {
          duration: 3000,
        });
        }
      })
    }

  }

 

}
