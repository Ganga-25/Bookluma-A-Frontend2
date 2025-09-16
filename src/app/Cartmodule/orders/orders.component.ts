import { Component } from '@angular/core';
import { AuthService } from '../../authenticationmodule/service/auth.service';
import { orders } from '../../authenticationmodule/interfaces/auth';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';
import { UserService } from '../../admin/user.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css'] // fixed typo
})
export class OrdersComponent {
  orders: orders[] = [];

  constructor(private authService: AuthService,private userService:UserService) {}

  ngOnInit(): void {
    this.userService.getUserOrders().subscribe({
      next: (res) => {
        this.orders = res.data.map(order => ({
          ...order,
          items: order.items.map(item => ({
            ...item,
            image: item.uploadimage && item.uploadimage.length > 0
              ? `${environment.imageUrl}${item.uploadimage[0]}`
              : 'assets/images/no-image.png' // fallback image
          }))
        }));
        console.log('Orders with images:', this.orders);
      },
      error: (err) => console.error('Failed to fetch orders:', err)
    });
  }
}
