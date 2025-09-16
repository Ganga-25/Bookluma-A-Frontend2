export interface signupDatas {
  UserName: string;
  UserEmail: string;
  UserPassword: string;
  UserRole: 'user';
  CreatedAt: string;
  Active: boolean;
}

export interface loginDatas {
  UserEmail: string;
  UserPassword: string;
}

export interface User {
  Id: number;
  UserName: string;
  UserEmail: string;
  UserRole?: string;
  Active: boolean;
  Isblocked: boolean;
  CreatedAt?:string;
}

export interface AuthResponse {
  StatusCodes: number;
  message: string;
  token?: string;
}







export interface Category {
  id: number;
  name: string;
  isActive?:boolean;
}

export interface Tag {
  id: number;
  name: string;
}

export interface ProductImage {
  id: number;
  image: string;
  productId: number;
}

export interface Products {
  id: number;
  title: string;
  description: string;
  price: number;
  author: string;
  rating: number;
  stock: number;
  isActive: boolean;
  categoryId: number;
  category: Category;
  tags: Tag[];
  images: ProductImage[];
  imageBase64?:string[];
  quantity?: number; // optional, frontend only
}

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}

export interface CartItemApi {
  productId: number;
  title: string;
  price: number;
  uploadimage: string[];
  quantity: number;
}

 export interface CartItemDTO {
  productId: number;
  quantity: number;
}



export interface cartItems {
  id?: string;
  userid: string;
  productId: string | number;
  title: string;
  price: number;
  quantity: number;
  uploadimage: string[];
  image: string;   // just the main/thumbnail image
  tag: string;     // main tag or category
}

export interface CheckoutResponseDTO {
  orderId: number;
  totalAmount: number;
  message: string;
}


export interface admin{
    email:string;
    password:string;
}

// export interface orders {
//   id?: string;                 
//   userId: string;             
//   items: cartItems[];        
//   orderDate: string;         
//   status: string;            
//   total: number;              
// }

export interface CreateOrderDTO {
  totalAmount: number;
  razorpayId?: string;
  orderId?: string;
}

// export interface UserOrderItem {
//   productId: number;
//   title: string;
//   quantity: number;
//   price: number;
// }

export interface ShippingAddressDTO {
  name: string;
  address: string;
  city: string;
  country: string;
  email: string;
}

export interface orders {
  id?: string;                 
  userId: string;             
  items: OrderItem[];         // ✅ now matches backend
  orderDate: string;         
  status: string;            
  totalAmount: number; 
  shippingAddress: ShippingAddressDTO;

}


export interface OrderItem {
  productId: number;
  title: string;
  quantity: number;
  price: number;
  uploadimage: string[];   // match backend property
   image?: string;
}


export interface UserOrderItem {
  productId: number;
  title: string;
  quantity: number;
  price: number;
  uploadimage: string[];
  image?: string; // will hold mapped image URL
}

 export interface UserOrder {
  orderId: number;
  razorpayId: string;
  orderDate: string;
  status: number;
   statusLabel?: string;
  totalAmount: number;
  shippingAddress: any;
  items: UserOrderItem[];
}

export interface wishlistItem {
  id?: string;
  userid: string;
  productId: string | number;
  title: string;
  price: number;
  quantity: number;
  uploadimage: string[];
  image: string;   // just the main/thumbnail image
  tag: string;     // main tag or category
}

export interface PaginationRequest {
  pageNo: number;
  pageSize: number;
}

export interface PaginationResponse<T> {
  pageNumber: number;
  pageSize: number;
  totalPage: number;
  totalItems: number;
  items: T[];
}

export interface ProductQuery{
    categoryId?: number;
  title?: string;
  searchText?: string;
}

export interface FilterDTO {
  paginationRequest: PaginationRequest;
  productQuery: ProductQuery;
}
