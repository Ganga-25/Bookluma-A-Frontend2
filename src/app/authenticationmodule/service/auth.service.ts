import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { ApiResponse, AuthResponse, CartItemApi, CartItemDTO, cartItems, CheckoutResponseDTO, CreateOrderDTO, FilterDTO, loginDatas, orders, PaginationRequest, PaginationResponse, Products, signupDatas, User } from '../interfaces/auth';
import { forkJoin, Observable, of, throwError } from 'rxjs';
import { map, mergeMap, switchMap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  cartCount=signal<number>(0);

  private baseUrl=environment.apiUrl;

  constructor(private http:HttpClient){}

    get isLoggedIn(): boolean {
    return !!localStorage.getItem('userId');
  }

  get userName(): string | null {
    return localStorage.getItem('userName');
  }

  get userRole(): string | null {
    return localStorage.getItem('userRole');
  }

  getUsersignup(postData:signupDatas):Observable<AuthResponse>{
   return this.http.post<AuthResponse>(`${this.baseUrl}/Authentication/Registration`,postData);
  }
  
getUserdata(loginData: loginDatas): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(`${this.baseUrl}/Authentication/Login`,loginData)
  .pipe(map(res=>{
    this.updateCartCount();
    return res;
  }))
    
}


getproduct(): Observable<Products[]> {
  return this.http.get<{statusCode:number, message:string, data:any[]}>(`${this.baseUrl}/Products/GetAllProducts`)
    .pipe(
      map(res => res.data.map(item => ({
        id: item.id,
        title: item.title,
        description: item.description,
        price: item.price,
        author: item.author,
        rating: item.rating,
        stock: parseInt(item.stock), 
        isActive: item.isActive,
        categoryId: item.categoryId,
        category: { 
          id: item.categoryId, 
          name: this.mapCategoryName(item.categoryId) // <-- function to convert ID → name
        },
        tags: item.tagId.map((id:number) => ({id, name: this.mapTagName(id)})), // convert IDs → names
        images: item.imageBase64.map((img:string, idx:number) => ({
          id: idx,
          image: `${environment.imageUrl}${img}`,
          productId: item.id
        }))
      })))
    );
}   

// Example mapping functions (you can define these or fetch from API)
 mapCategoryName(id: number): string {
  const categories: {[key:number]:string} = {
    
    4: 'Science-Fiction',
    5: 'Children',
    7: 'Fiction',
    8: 'Romance',
    9:'Fantasy'

  };
  return categories[id] || 'Unknown';
}

 mapTagName(id: number): string {
  const tags: {[key:number]:string} = {
    1: 'bestseller',
    2: 'newarrival'
  };
  return tags[id] || 'none';
}


getProductsByCategory(categoryId: number): Observable<Products[]> {
  return this.http
    .get<{ statusCode: number; message: string; data: any[] }>(
      `${this.baseUrl}/CategoryandTag/ProductswithCategory?id=${categoryId}`
    )
    .pipe(
      map(res =>
        res.data.map(item => ({
          id: item.id,
          title: item.title,
          description: item.description,
          price: item.price,
          author: item.author,
          rating: item.rating,
          stock: parseInt(item.stock),
          isActive: item.isActive,
          categoryId: item.categoryId,
          category: {
            id: item.categoryId,
            name: this.mapCategoryName(item.categoryId)
          },
          tags: item.tagId.map((id: number) => ({
            id,
            name: this.mapTagName(id)
          })),
          images: item.imageBase64.map((img: string, idx: number) => ({
            id: idx,
            image: `${environment.imageUrl}${img}`, // prepend baseUrl
            productId: item.id
          }))
        }))
      )
    );
}

getProductsByTag(tagId: number): Observable<Products[]> {
  return this.http
    .get<{ statusCode: number; message: string; data: any[] }>(
      `${this.baseUrl}/CategoryandTag/ProductswithTags?id=${tagId}`
    )
    .pipe(
      map(res =>
        res.data.map(item => ({
          id: item.id,
          title: item.title,
          description: item.description,
          price: item.price,
          author: item.author,
          rating: item.rating,
          stock: parseInt(item.stock),
          isActive: item.isActive,
          categoryId: item.categoryId,
          category: {
            id: item.categoryId,
            name: this.mapCategoryName(item.categoryId)
          },
          tags: item.tagId.map((id: number) => ({
            id,
            name: this.mapTagName(id)
          })),
          images: item.imageBase64.map((img: string, idx: number) => ({
            id: idx,
            image: `${environment.imageUrl}${img}`,
            productId: item.id
          }))
        }))
      )
    );
}


 addToCart(payload: { productId: number; quantity: number }): Observable<cartItems> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    return this.http.post<cartItems>(
      `${this.baseUrl}/CartItem/AddtoCart`,
      payload,
      { headers }
    ).pipe(map(res=>{this.updateCartCount() 
      return res;}));
  }

  // Get all cart items
  getCartItems(): Observable<cartItems[]> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    return this.http.get<{ statusCode: number; message: string; data: cartItems[] }>(
      `${this.baseUrl}/CartItem/AllCart`,
      { headers }
    ).pipe(
      map(res => res.data)
    );
  }

  // Delete cart item
deleteCartItem(productId: number, userId: number): Observable<void> {
  const token = localStorage.getItem('token');
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  };

  return this.http.delete<void>(
    `${this.baseUrl}/CartItem/DeleteCartItem`,
    { headers, body: productId }  // <-- send productId as body
  ).pipe(
      map(res => {
        this.updateCartCount(); // update cart count immediately
        return res;
      })
    );
}





updateCartItem(cartItemDTO: CartItemDTO): Observable<ApiResponse<string>> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.put<ApiResponse<string>>(
    `${this.baseUrl}/CartItem/UpdateCartItem`,
    cartItemDTO,
    { headers }
  );
}


// cart.service.ts
getUserCartByAdmin(userId: number): Observable<cartItems[]> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.get<{ statusCode: number; message: string; data: cartItems[] }>(
    `${this.baseUrl}/CartItem/UserCart/${userId}`,
    { headers }
  ).pipe(
    map(res => res.data)
  );
}

updateCartCount(): void {
  const userId = localStorage.getItem('userId');
  if (!userId) return;

  this.getCartItems().subscribe({
    next: items => this.cartCount.set(items.length),
    error: err => console.error('Failed to update cart count', err)
  });
}

 // Razorpay create order
createRazorpayOrder(): Observable<ApiResponse<CreateOrderDTO>> {

 const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.post<ApiResponse<CreateOrderDTO>>(
    `${this.baseUrl}/Order/RazorpaycreateOrder`,
    {},
    { headers }
  );
}

// Razorpay verify payment
verifyRazorpayPayment(paymentData: any): Observable<ApiResponse<boolean>> {

   const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.post<ApiResponse<boolean>>(
    `${this.baseUrl}/Order/Razorpay-verify`,
    paymentData,
    { headers }
  );
}

// Place order
checkoutOrder(paymentRequest: any): Observable<ApiResponse<CheckoutResponseDTO>> {

   const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.post<ApiResponse<CheckoutResponseDTO>>(
    `${this.baseUrl}/Order/Placeorder`,
    paymentRequest,
     { headers }
  );
}

// auth/service/auth.service.ts
getFilteredProducts(filterDTO: FilterDTO): Observable<PaginationResponse<Products>> {
  return this.http.post<any>(`${this.baseUrl}/Products/Filter`, filterDTO)
    .pipe(
      map(res => {
        if (res.statusCode === 200 && res.data) {
          const data = res.data;
          return {
            pageNumber: data.pageNumber,
            pageSize: data.pageSize,
            totalPage: data.totalPage,
            totalItems: data.totalItems,
            items: data.items.map((item: any) => ({
              ...item,
              images: item.uploadimage?.length
                ? item.uploadimage.map((img: string) => ({ image: `${environment.imageUrl}${img}` }))
                : [{ image: 'assets/default-book.png' }]
            }))
          };
        } else {
          return { pageNumber: 1, pageSize: 2, totalPage: 1, totalItems: 0, items: [] };
        }
      })
    );
}

 logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    this.cartCount.set(0);
  }


  
}









// getAllUsers(): Observable<User[]> {
//   return this.http.get<User[]>(`${this.baseUrl}/User/AllUsers`);
// }

//    getTotalOrders() {
//     return this.http.get<orders[]>(`http://localhost:3000/order`);
  
// }

// placeOrder(userId: string): Observable<orders> {
//   return this.getCartItems(userId).pipe(
//     switchMap((cartItems: cartItems[]) => {
//       if (cartItems.length === 0) return throwError(() => new Error('Cart is empty'));

//       const order: orders = {
//         userId: userId,
//         items: cartItems,
//         orderDate: new Date().toISOString(),
//         status: 'confirmed',
//         total: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
//       };

//       return this.http.post<orders>(this.ordersUrl, order).pipe(
//         switchMap((createdOrder: orders) =>
//           forkJoin(cartItems.map(item => this.deleteCartItem(item.id!,userId))).pipe(
//             map(() =>{
//               this.cartCount.set(0);
//                return  createdOrder})
//           )
//         )
//       );
//     })
//   );
// }


  // addToCart(payload: { productId: number, quantity: number }, token: string): Observable<cartItems> {
  //   const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  //   return this.http.post<cartItems>(
  //     `${this.baseUrl}/CartItem/AddtoCart`,
  //     payload,
  //     { headers }
  //   );
  // }



  //.pipe(
    // switchMap(existingItems => {
    //   if (existingItems.length > 0) {
    //     const existing = existingItems[0];
    //     const updatedItem = { ...existing, quantity: existing.quantity + cartItem.quantity };
    //     return this.http.put(`${this.cartUrl}/${existing.userid}`, updatedItem);
    //   } else {
    //     return this.http.post(this.cartUrl, cartItem);
    //   }
    // }),
    // map(res=>{
    //   this.updateCartCount(cartItem.userid)
    //   return res;
    // })

    // deleteCartItem(cartItemId: string, userId: string): Observable<void> {
//   const token = localStorage.getItem('token');
//   const headers = { Authorization: `Bearer ${token}` };

//   return this.http.request<void>('delete', `${this.baseUrl}/CartItem/DeleteCartItem`, {
//     body: cartItemId, // send productId in body
//     headers
//   }).pipe(
//     map(res => {
//       this.updateCartCount();
//       return res;
//     })
//   );

//  private  url="http://localhost:3000/users"    
//    private cartUrl = "http://localhost:3000/cart";
//    private ordersUrl="http://localhost:3000/orders"
