import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../authenticationmodule/service/auth.service';
import { ApiResponse, User, UserOrder, UserOrderItem, cartItems } from '../../../authenticationmodule/interfaces/auth';
import { environment } from '../../../../environments/environment';
import { UserService } from '../../user.service';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { GenericDialogComponent } from '../../../generic-dialog/generic-dialog/generic-dialog.component';

@Component({
  selector: 'app-userdetails',
  imports: [CommonModule,FormsModule],
  templateUrl: './userdetails.component.html',
  styleUrls: ['./userdetails.component.css']
})
export class UserdetailsComponent implements OnInit {

  userId!: number;  // <-- make it a number
  user: User | undefined;
  cartItems: cartItems[] = [];
  orders: UserOrder[] = [];
  subtotal: number = 0;

   private dialog = inject(MatDialog);

  orderStatusList = [
  { id: 0, name: 'Pending' },
  { id: 1, name: 'Processing' },
  { id: 2, name: 'Shipped' },
  { id: 3, name: 'Delivered' },
  { id: 4, name: 'Cancelled' }
];

  constructor(private authService: AuthService,
     private route: ActivatedRoute,
    private userService:UserService) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.userId = idParam ? Number(idParam) : NaN;

    if (!isNaN(this.userId)) {
      this.fetchUserDetails(this.userId);
      this.fetchUserOrders(this.userId);
      this.fetchUserCart(this.userId);
    } else {
      console.error("Invalid userId in route param:", idParam);
    }
  }




  fetchUserOrders(userId: number): void {
    this.userService.getUserOrdersAdmin(userId).subscribe({
      next: (res) => {
        if (res.statusCode === 200 && res.data) {
          this.orders = res.data.map((order: UserOrder) => ({
            ...order,
            items: order.items.map((item: UserOrderItem) => ({
              ...item,
              image: item.uploadimage?.length
                ? `${environment.imageUrl}${item.uploadimage[0]}`
                : 'assets/images/no-image.png'
            }))
          }));
        } else {
           this.dialog.open(GenericDialogComponent, {
          data: {
            title: 'No Orders Found 📭',
            message: res.message || 'This user has no orders available.'
          }
        });
        }
      },
      error: (err) => console.error('Error fetching user orders', err)
    });
  }

  fetchUserCart(userId: number): void {
    this.authService.getUserCartByAdmin(userId).subscribe({
      next: (cart: cartItems[]) => {
        this.cartItems = cart.map((item) => ({
          ...item,
          image: item.uploadimage?.length
            ? `${environment.imageUrl}${item.uploadimage[0]}`
            : 'assets/images/no-image.png'
        }));
      },
      error: (err) => console.error('Failed to fetch cart items:', err)
    });
  }

fetchUserDetails(userId: number): void {
  this.userService.getUserById(userId).subscribe({
    next: (res: ApiResponse<any>) => {
      console.log("API Response for user details:", res);

      if (res.statusCode === 200 && res.data) {
        this.user = {
          Id: res.data.id,
          UserName: res.data.userName,
          UserEmail: res.data.userEmail,
          UserRole: res.data.userRole ?? 'N/A',      // default if missing
          Active: res.data.active,
          Isblocked: res.data.isblocked,
          CreatedAt: res.data.createdAt ?? ''        // default if missing
        };
        console.log("Mapped User:", this.user);
      } else {
        alert(res.message);
      }
    },
    error: (err) => console.error('Error fetching user details', err)
  });
}

updateOrderStatus(orderId: number, newStatus: number) {
  this.userService.updateOrderStatus(orderId, newStatus).subscribe({
    next: (response) => {
      console.log("Status updated successfully:", response);

      // update UI locally
      const order = this.orders.find(o => o.orderId === orderId);
      if (order) {
        order.status = newStatus;
      }
    },
    error: (err) => {
      console.error("Error updating status", err);
    }
  });
}



}
