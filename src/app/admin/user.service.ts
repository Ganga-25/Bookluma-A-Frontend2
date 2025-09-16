import { Injectable } from '@angular/core';
import { ApiResponse, cartItems, orders, Products, User } from '../authenticationmodule/interfaces/auth';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

private baseUrl=environment.apiUrl;

 constructor(private http:HttpClient){}

  getUserOrders(): Observable<ApiResponse<orders[]>> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.get<ApiResponse<orders[]>>(
    `${this.baseUrl}/Order/UserOrder-user`,
    { headers }
  );
}

getAllUsers():Observable<ApiResponse<User[]>>{
  const token=localStorage.getItem('token') || '';
  const headers=new HttpHeaders({Authorization:`Bearer ${token}`});

  return this.http.get<ApiResponse<User[]>>(`${this.baseUrl}/User/AllUsers`,
    {headers}
  )
     
}

getUserById(userId: number): Observable<ApiResponse<User>> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.get<ApiResponse<User>>(
    `${this.baseUrl}/User/UserById/${userId}`,
    { headers }
  );
}


blockUser(userId: string): Observable<ApiResponse<string>> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  // Use PATCH and route parameter instead of query string
  return this.http.patch<ApiResponse<string>>(
    `${this.baseUrl}/User/BlockUser/${userId}`,
    {},
    { headers }
  );
}


// order.service.ts
getUserOrdersAdmin(userId: number) {
  const token = localStorage.getItem('token') || '';
  const headers = { Authorization: `Bearer ${token}` };

  return this.http.get<ApiResponse<any>>(
    `${this.baseUrl}/Order/UserOrder-admin/${userId}`,
    { headers }
  );
}



updateOrderStatus(orderId: number, orderStatus: number): Observable<any> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.patch(
    `${this.baseUrl}/Order/UpdateStatus?orderId=${orderId}&orderStatus=${orderStatus}`,
    {}, // body is empty since params are in query string
    { headers }
  );
}


getRevenue(): Observable<{ statusCode: number, message: string, data: number }> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
  return this.http.get<{ statusCode: number, message: string, data: number }>(
    `${this.baseUrl}/Order/Revenue`,
    { headers }
  );
}


getProductsSold(): Observable<{ statusCode: number, message: string, data: number }> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
  return this.http.get<{ statusCode: number, message: string, data: number }>(
    `${this.baseUrl}/Order/ProductsSold`,
    { headers }
  );
}


getTotalOrders(): Observable<{ statusCode: number, message: string, data: number }> {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.get<{ statusCode: number, message: string, data: number }>(
    `${this.baseUrl}/Order/TotalOrders`,
    { headers }  // <-- fixed here
  );
}






//   constructor(private http:HttpClient) { }
//    private  url="http://localhost:3000/users" 
//   getUserByid(id:string):Observable<User>{
//   return this.http.get<User>(`http://localhost:3000/users/${id}`)

// }
// getUserOrders(userId:string):Observable<orders[]>{
//        return this.http.get<orders[]>(`http://localhost:3000/orders?userid=${userId}`);

//    }

//    getUserCarts(userId:string):Observable<cartItems[]>{
//    return this.http.get<cartItems[]>(`http://localhost:3000/cart?userid=${userId}`)

//    }
//    getTotalUsers():Observable<User[]>{
//     return this.http.get<User[]>("http://localhost:3000/users");

//    }
//    getTotalOrders():Observable<orders[]>{
//     return this.http.get<orders[]>("http://localhost:3000/orders");
//    }

  
}