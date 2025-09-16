import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { Products } from "../../../authenticationmodule/interfaces/auth";
import { ProductService } from "../product.service";
import { AuthService } from "../../../authenticationmodule/service/auth.service";
import { Component, inject, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { environment } from "../../../../environments/environment";
import { MatSnackBar } from "@angular/material/snack-bar";

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Products[] = [];
  filteredProducts: Products[] = [];
  selectedCategoryId: number = 1;  // default category id
  selectedCategoryName: string = 'Fiction';

  

  private snackBar = inject(MatSnackBar);

  // 🔥 store both id + name
  categories = [
    { id: 7, name: 'Fiction' },
    { id: 9, name: 'Fantasy' },
    { id: 8, name: 'Romance' },
    { id: 4, name: 'Science-Fiction' },
    { id: 5, name: 'Children' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router:Router,
    private authservice: AuthService,
    private productService: ProductService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const categoryId = params.get('id');
      if (categoryId) {
        this.loadProductsByCategory(+categoryId);
      } else {
        this.loadProductsByCategory(this.selectedCategoryId);
      }
    });
  }

  selectCategory(category: { id: number; name: string }) {
    this.selectedCategoryId = category.id;
    this.selectedCategoryName = category.name;
    this.loadProductsByCategory(category.id);
  }

  private loadProductsByCategory(idNum: number) {
    this.authservice.getProductsByCategory(idNum).subscribe({
      next: (products: Products[]) => {
        this.products = products.map(p => ({
          ...p,
          images: p.images && p.images.length
            ? p.images.map(img=>({
              ...img,
              image:img.image.startsWith('http')?img.image:`${environment.imageUrl}${img.image}`
            }))
            : [{ id: 0, productId: p.id, image: 'assets/default-book.png' }]
        }));
        this.filteredProducts = this.products;
      },
      error: err => {
        console.error("Error fetching products by categoryId:", err);
        this.filteredProducts = [];
      }
    });
  }

  toggleActive(product: Products): void {
    const updatedProduct = { ...product, isActive: true };
    this.productService.deactivateProduct(product.id).subscribe({
      next: () => {
        product.isActive = true;
        //alert('Product reactivated successfully');
         this.snackBar.open('Product reactivated successfully', 'Close', {
        duration: 3000,
        panelClass: ['snackbar-success']
      });
      },
      error: () => {
         this.snackBar.open('Error while reactivating product', 'Close', {
        duration: 3000,
        panelClass: ['snackbar-error']
      });      }
    });
  }

   navigateToAdd() {
    this.router.navigate(['/admin/products/add']);
  }
}
