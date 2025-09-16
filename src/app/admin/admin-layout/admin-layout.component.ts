import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  constructor(private router:Router){}
     getProductList(){
    this.router.navigate(['/admin/products/:category']);
  }
  
 isProductManagementisActive():boolean{
  return this.router.url.includes('products');
 }
getUserList(){
  this.router.navigate(['/admin/users/userlist']);
}
isUserManagementisActive():boolean{
  return this.router.url.includes('users');
}
adminDashboard(){
  
  this.router.navigate(['/admin/dashboard']);
}
  
isDashboardActive():boolean{
  return this.router.url.includes('/admin/dashboard');
}
 navigateToHome() {
    this.router.navigate(['/home']);
  }

}
