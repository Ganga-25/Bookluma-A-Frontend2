import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductListComponent } from './product-management/product-list/product-list.component';
import { ProductAddComponent } from './product-management/product-add/product-add.component';
import { ProductEditComponent } from './product-management/product-edit/product-edit.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { adminGuard } from './auth/admin.guard';
import { UserdetailsComponent } from './usermanagement/userdetails/userdetails.component';
import { UserlistComponent } from './usermanagement/userlist/userlist.component';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';


const routes: Routes = [
 {
  path: '',
  component: AdminLayoutComponent,
  canActivate: [adminGuard],
  children: [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: AdminDashboardComponent,data:{title:' Admin Session', showBanner:true}, },
    { path: 'products/add', component: ProductAddComponent },
    { path: 'products/:category', component: ProductListComponent },
    { path: 'products/edit/:id', component: ProductEditComponent },
    { path: 'users/userlist', component: UserlistComponent },
    { path: 'users/userdetails/:id', component: UserdetailsComponent },
  ]
}


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
