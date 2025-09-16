import { Component } from '@angular/core';
import { FilterDTO, Products } from '../../../authenticationmodule/interfaces/auth';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../authenticationmodule/service/auth.service';
import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-filteredproducts',
  standalone: true,
  imports: [NgFor, TitleCasePipe, RouterLink],
  templateUrl: './filteredproducts.component.html',
  styleUrls: ['./filteredproducts.component.css']
})
export class FilteredproductsComponent {

  filteredProducts: Products[] = [];
  categoryName: string | null = null;

  currentPage = 1;
  pageSize = 2; // number of products per page
  totalPages = 0;
  totalItems = 0;

  categoryId?: number;
  searchText = ''; // search text

  constructor(private router: ActivatedRoute, private authservice: AuthService) {}

  ngOnInit() {
    this.router.paramMap.subscribe(params => {
      const categoryId = params.get('id');
      if (categoryId) {
        this.categoryId = +categoryId;
        this.categoryName = this.authservice.mapCategoryName(this.categoryId);

        this.loadProducts(1); // fetch first page of products
      }
    });
  }

loadProducts(page: number = 1) {
  if (!this.categoryId) return;

  this.currentPage = page;

  const filterDTO: FilterDTO = {
    productQuery: {
      categoryId: this.categoryId,
      searchText: this.searchText
    },
    paginationRequest: {
      pageNo: this.currentPage,
      pageSize: this.pageSize
    }
  };

 this.authservice.getFilteredProducts(filterDTO).subscribe(res => {
  this.filteredProducts = res.items.map(item => ({
    ...item,
    images: item.imageBase64?.length
      ? item.imageBase64.map((img: string, index: number) => ({
          id: index,               // dummy id
          productId: item.id,      // link to product
          image: `${environment.imageUrl}${img}`
        }))
      : [{ id: 0, productId: item.id, image: 'assets/default-book.png' }] // default image
  }));
  this.totalPages = res.totalPage || 1;
  this.totalItems = res.totalItems;
});

}


  searchProducts() {
    this.loadProducts(1); // reset to first page on search
  }

  changeCategory(categoryId: number) {
    this.categoryId = categoryId;
    this.categoryName = this.authservice.mapCategoryName(categoryId);
    this.loadProducts(1); // reset page when changing category
  }

  // Optional: helper to check if prev/next buttons should be disabled
  canGoPrev(): boolean {
    return this.currentPage > 1;
  }

  canGoNext(): boolean {
    return this.currentPage < this.totalPages;
  }

}
