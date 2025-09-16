import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../authenticationmodule/service/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { GenericDialogComponent } from '../../generic-dialog/generic-dialog/generic-dialog.component';

declare var Razorpay: any;

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  checkoutForm: FormGroup;
  totalPrice: number = 0;
  private router = inject(Router);
   private dialog = inject(MatDialog);

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.checkoutForm = this.fb.group({
      firstName: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      country: ['', Validators.required],
      state: [''],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    this.totalPrice = history.state?.totalPrice ?? 0;
  }

  placeOrder() {
    this.authService.createRazorpayOrder().subscribe({
      next: (res) => {
        if (res.statusCode !== 200) {
         this.dialog.open(GenericDialogComponent, {
            data: {
                    title: 'Order Creation Failed ❌',
                   message: res.message || 'We could not initiate your order. Please try again later.'
           }
        });
 
          return;
        }

        const order = res.data; // CreateOrderDTO from backend

        const options = {
          key: 'rzp_test_R5ay89JAKX65QO', // only key_id
          amount: order.totalAmount * 100,
          currency: 'INR',
          order_id: order.orderId, // backend-generated order
          handler: (response: any) => {
            this.verifyPayment(response);
          },
          prefill: {
            name: this.checkoutForm.value.firstName,
            email: this.checkoutForm.value.email
          }
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      },
      error: (err) => {
        this.dialog.open(GenericDialogComponent, {
             data: {
            title: 'Error ⚠️',
           message: 'Failed to create Razorpay order. Please check your connection and try again.'
               }
            });
           console.error(err);
                 }
            });
           }

  verifyPayment(response: any) {
    this.authService.verifyRazorpayPayment(response).subscribe({
      next: (res) => {
        if (res.statusCode === 200 && res.data) {
          this.finalizeOrder();
        } else {
          //alert('Payment verification failed');
          this.dialog.open(GenericDialogComponent, {
  data: {
    title: 'Payment Verification Failed ❌',
    message: 'Your payment could not be verified. If money is deducted, it will be refunded.'
  }
});

        }
      },
      error: (err) => {
        //alert('Error verifying payment');
        this.dialog.open(GenericDialogComponent, {
  data: {
    title: 'Verification Error ⚠️',
    message: 'An error occurred while verifying your payment. Please contact support if needed.'
  }
});

        console.error(err);
      }
    });
  }

  finalizeOrder() {
    const paymentRequestDTO = {
      paymentMethod: "Razorpay",
      shippingAddress: {
        name: this.checkoutForm.value.firstName,
        email: this.checkoutForm.value.email,
        address: this.checkoutForm.value.address,
        city: this.checkoutForm.value.city,
        country: this.checkoutForm.value.country
      }
    };

    this.authService.checkoutOrder(paymentRequestDTO).subscribe({
      next: (res) => {
        if (res.statusCode === 200) {
          this.authService.cartCount.set(0);
           this.dialog.open(GenericDialogComponent, {
                  data: { title: 'Order Successful  🎉', message: `Thank you for your purchase! Your order has been placed and is on the way 🚚.` }
                });

         // alert('Order placed successfully!');
          this.router.navigate(['/orders']);
        }
      },
      error: (err) => {
       // alert('Checkout failed');
       this.dialog.open(GenericDialogComponent, {
             data: {
               title: 'Checkout Failed ❌',
               message: 'We could not process your order. Please try again later.'
               }
         });

        console.error(err);
      }
    });
  }
}
