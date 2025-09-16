import { Component } from '@angular/core';
import { FooterComponent } from '../footer/footer.component';
import { NavbarComponent } from '../navbar/navbar.component';
import { RouterLink } from '@angular/router';
import { ProductlistComponent } from '../../ProductmanagementModule/user/productlist/productlist.component';
import { MovingimageComponent } from '../movingimage/movingimage.component';
import { ReviewComponent } from '../review/review.component';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [NavbarComponent,ProductlistComponent,MovingimageComponent,ReviewComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
