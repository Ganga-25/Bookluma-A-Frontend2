import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './Homepage/navbar/navbar.component';
import { HomeComponent } from './Homepage/home/home.component';
import { FooterComponent } from './Homepage/footer/footer.component';
import { UserloginComponent } from './authenticationmodule/userlogin/userlogin.component';
import { UsersignupComponent } from './authenticationmodule/usersignup/usersignup.component';
import { CommonModule } from '@angular/common';
import { AuthService } from './authenticationmodule/service/auth.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { trigger, state, style, transition, animate } from '@angular/animations';
@Component({
  selector: 'app-root',
  imports: [RouterModule,FooterComponent,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-10px)' }),
        animate('150ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('100ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ]
})
export class AppComponent {

  title = 'bookluma';
     isUserMenuOpen = false;
  isMobileMenuOpen = false;
 cartCount!: () => number;

  constructor(public authService: AuthService, private router: Router) {
    this.cartCount=this.authService.cartCount;

     this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
  
  }
  })
     }
  
  ngOnInit() {
    this.authService.updateCartCount(); // initial fetch
  }

 toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  logout() {
    this.authService.logout();
    this.authService.cartCount.set(0);
    this.router.navigate(['/home']);
    this.isUserMenuOpen = false;
  }

  goToPage(path: string) {
  if (this.router.url === path) {
    // already on the page → just scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    // navigate to the page
    this.router.navigate([path]).then(() => {
      // after navigation, scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

   
}
