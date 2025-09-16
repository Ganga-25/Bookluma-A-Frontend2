import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-movingimage',
  imports: [CommonModule],
  templateUrl: './movingimage.component.html',
  styleUrl: './movingimage.component.css'
})
export class MovingimageComponent {
   currentSlide = 0;
  isTransitioning = false;


  

  images = [
    '/assets/clay-banks-w_qTfiPbjbg-unsplash.jpg',
    '/assets/20161231-094705_orig.jpg',
    '/assets/taylor-D9_QOTmbFAg-unsplash.jpg',
    '/assets/book-composition-with-open-book.jpg'
    
    
  ];

  
  nextSlide(): void {
    if (this.isTransitioning) return;
    
    this.isTransitioning = true;
    
    // Check if we're at the last slide
    if (this.currentSlide === this.images.length - 1) {
      // Temporarily add a clone of the first image at the end
      this.images = [...this.images, this.images[0]];
      
      setTimeout(() => {
        this.currentSlide++;
        
        // After transition, jump to the real first slide without animation
        setTimeout(() => {
          this.currentSlide = 0;
          this.images = this.images.slice(0, -1); // Remove the temporary clone
          this.isTransitioning = false;
        }, 50);
      }, 10);
    } else {
      this.currentSlide = (this.currentSlide + 1) % this.images.length;
      
      setTimeout(() => {
        this.isTransitioning = false;
      }, 500);
    }
  }

  prevSlide(): void {
    if (this.isTransitioning) return;
    
    this.isTransitioning = true;
    
    // Check if we're at the first slide
    if (this.currentSlide === 0) {
      // Temporarily add a clone of the last image at the beginning
      this.images = [this.images[this.images.length - 1], ...this.images];
      
      setTimeout(() => {
        this.currentSlide = 0; // Stay at the clone
        
        // After transition, jump to the real last slide without animation
        setTimeout(() => {
          this.currentSlide = this.images.length - 2;
          this.images = this.images.slice(1); // Remove the temporary clone
          this.isTransitioning = false;
        }, 50);
      }, 10);
    } else {
      this.currentSlide = (this.currentSlide - 1 + this.images.length) % this.images.length;
      
      setTimeout(() => {
        this.isTransitioning = false;
      }, 500);
    }
  }

  goToSlide(index: number): void {
    if (this.isTransitioning || index === this.currentSlide) return;
    
    this.isTransitioning = true;
    this.currentSlide = index;
    
    setTimeout(() => {
      this.isTransitioning = false;
    }, 500);
  }
}