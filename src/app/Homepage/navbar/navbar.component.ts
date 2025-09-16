
import { Component, Inject, inject, DOCUMENT } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(@Inject(DOCUMENT) private document:Document,    private router:Router){}
  
 scrollTo(selectId: string) {
  const element = this.document.getElementById(selectId);
  if (element) {
    const headerOffset = 80; // adjust to your navbar height in px
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

  

}
