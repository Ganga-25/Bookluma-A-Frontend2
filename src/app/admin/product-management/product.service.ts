import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { map, Observable, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Products, wishlistItem } from '../../authenticationmodule/interfaces/auth';



@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private baseUrl = `${environment.apiUrl}/Products`;

  constructor(private http: HttpClient) { }

  // Helper to get JWT from localStorage
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // Assuming token is stored in localStorage
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  addProduct(product: Products): Observable<ApiResponse<Products>> {
    return this.http.post<ApiResponse<Products>>(
      `${this.baseUrl}/AddProduct`,
      product,
      { headers: this.getAuthHeaders() }
    );
  }

  updateProduct(productId: number, product: Products): Observable<ApiResponse<Products>> {
    return this.http.put<ApiResponse<Products>>(
      `${this.baseUrl}/UpdateProduct/${productId}`,
      product,
      { headers: this.getAuthHeaders() }
    );
  }

deactivateProduct(productId: number): Observable<ApiResponse<Products>> {
  return this.http.patch<ApiResponse<Products>>(
    `${this.baseUrl}/DeactivateProduct/${productId}`,
    {},
    { headers: this.getAuthHeaders() }
  );
}



getProductById(productId: number): Observable<Products> {
  return this.http.get<ApiResponse<any>>(
    `${this.baseUrl}/GetById?id=${productId}`
  ).pipe(
    map((res) => {
      const product = res.data;

      // normalize imageBase64 → images[]
      product.images = (product.imageBase64 || []).map((img: string, index: number) => ({
        id: index,
        image: img,
        productId: product.id
      }));

      return product as Products;
    })
  );
}




updateProductWithFiles(productId: number, formData: FormData): Observable<ApiResponse<Products>> {
  // Do NOT set Content-Type headers for FormData
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });

  return this.http.put<ApiResponse<Products>>(
    `${this.baseUrl}/UpdateProduct?id=${productId}`,
    formData,
    { headers }
  );
}

// Add Product with file upload
addProductWithFiles(formData: FormData): Observable<ApiResponse<Products>> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  // DO NOT set 'Content-Type' manually for FormData
  return this.http.post<ApiResponse<Products>>(
    `${this.baseUrl}/AddProduct`,
    formData,
    { headers }
  );
}



  // Toggle product in wishlist
  addToWishlist(productId: number): Observable<ApiResponse<string>> {
     const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    return this.http.post<ApiResponse<string>>
    (`${environment.apiUrl}/Wishlist/AddtoWishlist`, 
      { productId },
    {headers}
  );
  }

  getWishlist():Observable<ApiResponse<wishlistItem[]>>{
     const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    return this.http.get<ApiResponse<wishlistItem[]>>
    (`${environment.apiUrl}/Wishlist/Getwishlist`,
      {headers}

    );

  }


  // Error handler
  private handleError(error: HttpErrorResponse) {
    let errorMsg = 'Something went wrong!';
    if (error.error instanceof ErrorEvent) {
      errorMsg = `Client Error: ${error.error.message}`;
    } else {
      errorMsg = `Server Error (${error.status}): ${error.message}`;
    }
    return throwError(() => new Error(errorMsg));
  }

}
