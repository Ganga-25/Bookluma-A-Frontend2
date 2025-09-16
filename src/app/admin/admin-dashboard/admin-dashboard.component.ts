import { CommonModule, TitleCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../authenticationmodule/service/auth.service';
import { UserService } from '../user.service';
import { NgChartsModule } from 'ng2-charts';
import { ChartData } from 'chart.js';
import { ChartType } from 'chart.js';
import { ChartOptions } from 'chart.js';
import { Title } from '@angular/platform-browser';


@Component({
  selector: 'app-admin-dashboard',
  standalone:true,
  imports: [NgChartsModule,CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  totalBooks = 0;
  totalUsers = 0;
  totalOrders = 0;
  pageTitle:string='';
  showbanner:boolean=false;
 totalProductsSold: number = 0;
totalRevenue: number = 0;


  constructor(private authService:AuthService,
    private userService:UserService, private router:ActivatedRoute, private titleservice:Title ){}
 


  public barChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        display: true
      }
    }
  };

  public barChartType: ChartType = 'bar';

  public barChartData: ChartData<'bar'> = {
    labels: ['Books', 'Users', 'Orders'],
    datasets: [
      {
        data: [23, 7, 10],
        label: 'Website Statistics',
        backgroundColor: ['#1E88E5', '#43A047', '#FB8C00'],
      },
    ],
  };

 
 ngOnInit(){

  this.pageTitle=this.router.snapshot.data['title'];
  this.showbanner=this.router.snapshot.data['showBanner'];
  this.titleservice.setTitle(this.pageTitle);






  this.authService.getproduct().subscribe({
    next:(value)=> { this.totalBooks=value.length
      this.updateChart()
    },
    error:(err)=>{console.log(err)
      alert('error occured while fetching products');
    }
  })
this.userService.getAllUsers().subscribe({
  next: (res) => {
    this.totalUsers = res.data.length;  // use res.data
    this.updateChart();
  },
  error: (err) => {
    console.log(err);
    alert('Error occurred while fetching users');
  }
});

  this.userService.getTotalOrders().subscribe({
    next:(res:any)=>{
      this.totalOrders=res.data;
       this.updateChart();
    },
    error:(err)=> { console.log(err)
         alert('error occured while fetching orders');
    },
  })
 

 this.userService.getRevenue().subscribe({
    next: (res: any) => {
        this.totalRevenue = res.data; // <-- only the number
    },
    error: (err) => console.log(err),
});

this.userService.getProductsSold().subscribe({
    next: (res: any) => {
        this.totalProductsSold = res.data; // <-- only the number
    },
    error: (err) => console.log(err),
});


 }
 updateChart(): void {
    this.barChartData.datasets[0].data = [
      this.totalBooks,
      this.totalUsers,
      this.totalOrders,
      this.totalProductsSold,
      this.totalRevenue,
    ];
  }
 





}


