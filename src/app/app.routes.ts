import { Routes } from '@angular/router';
import { UserloginComponent } from './authenticationmodule/userlogin/userlogin.component';
import { UsersignupComponent } from './authenticationmodule/usersignup/usersignup.component';
import { HomeComponent } from './Homepage/home/home.component';
import { FilteredproductsComponent } from './ProductmanagementModule/category/filteredproducts/filteredproducts.component';
import { AddcartComponent } from './Cartmodule/addcart/addcart.component';
import { ProductdetailsComponent } from './Cartmodule/productdetails/productdetails.component';
import { CheckoutComponent } from './Cartmodule/checkout/checkout.component';
import { OrdersComponent } from './Cartmodule/orders/orders.component';
import { AboutusComponent } from './Homepage/aboutus/aboutus.component';
import { WishlistComponent } from './Cartmodule/wishlist/wishlist.component';


export const routes: Routes = [
    {path:'login',component:UserloginComponent},
    {path:'signup',component:UsersignupComponent},
    {path:'home',component:HomeComponent},
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'filtered/:id', component:FilteredproductsComponent},
    {path:'addcart', component:AddcartComponent},
    {path:'product/:id',component:ProductdetailsComponent},
    {path:'checkout',component:CheckoutComponent},
    {path:'orders',component:OrdersComponent},
    {path:'aboutus',component:AboutusComponent},
    {path:'wishlist',component:WishlistComponent},
  

     {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule)
  }

    
    
];
