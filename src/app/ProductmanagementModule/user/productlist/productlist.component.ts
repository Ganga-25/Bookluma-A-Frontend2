import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../authenticationmodule/service/auth.service';
import { NgFor, NgIf } from '@angular/common';
import { Products } from '../../../authenticationmodule/interfaces/auth';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { __param } from 'tslib';

@Component({
  selector: 'app-productlist',
  standalone:true,
  imports: [NgFor,RouterLink],
  templateUrl:'./productlist.component.html',
  styleUrl: './productlist.component.css'
})
export class ProductlistComponent implements OnInit {
 private  authservice=inject(AuthService)
 productList:Products[]=[];
 bestSellers:Products[]=[];
 newArrivals:Products[]=[];
 fantacy:Products[]=[];
 romance:Products[]=[];

ngOnInit() {
  // Best Sellers -> TagId = 1 (example)
  this.authservice.getProductsByTag(1).subscribe((products: Products[]) => {
    this.bestSellers = products;
  });

  // New Arrivals -> TagId = 2 (example)
  this.authservice.getProductsByTag(2).subscribe((products: Products[]) => {
    this.newArrivals = products;
  });

  // Fantasy -> CategoryId = 4 (example)
  this.authservice.getProductsByCategory(9).subscribe((products: Products[]) => {
    this.fantacy = products;
  });

  // Romance -> CategoryId = 5 (example)
  this.authservice.getProductsByCategory(8).subscribe((products: Products[]) => {
    this.romance = products;
  });
}
}
