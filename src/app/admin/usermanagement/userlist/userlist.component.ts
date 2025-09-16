import { Component, inject } from '@angular/core';
import { AuthService } from '../../../authenticationmodule/service/auth.service';
import { User } from '../../../authenticationmodule/interfaces/auth';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiResponse } from '../../../authenticationmodule/interfaces/auth';
import { UserService } from '../../user.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GenericDialogComponent } from '../../../generic-dialog/generic-dialog/generic-dialog.component';

@Component({
  selector: 'app-userlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './userlist.component.html',
  styleUrls: ['./userlist.component.css']
})
export class UserlistComponent {
  users: User[] = [];
  loading: boolean = false;
   private dialog = inject(MatDialog);
   private snackbar=inject(MatSnackBar);

  constructor(private authService: AuthService, 
    private router: Router,
  private userService:UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.userService.getAllUsers().subscribe({
      next: (res: ApiResponse<any[]>) => {
        if (res.statusCode === 200 && res.data) {
          this.users = res.data.map(u => ({
            Id: u.id,
            UserName: u.userName,
            UserEmail: u.userEmail,
            UserRole: u.userRole ?? 'N/A',
            Active: u.active,
            Isblocked: u.isblocked,
            CreatedAt: u.createdAt ?? ''
          }));
        } else {
           this.snackbar.open(res.message || 'Failed to fetch users', 'Close', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        }
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
      console.error(err);
        this.snackbar.open('Error fetching users ❌', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
        this.loading = false;
      }
    });
  }

  viewUser(userId: string) {
    this.router.navigate(['/admin/users/userdetails', userId]);
  }

  toggleBlock(user: User) {
    this.userService.blockUser(user.Id.toString()).subscribe({
      next: (res) => {
        if (res.statusCode === 200) {
          //alert(res.message);
          this.snackbar.open(res.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['snackbar-success'] // custom class (optional)
        });
          
          // Toggle block status locally
          user.Isblocked = !user.Isblocked;
          user.Active = !user.Active; // Optional: update Active if it changes on block
        } else {
           this.snackbar.open(res.message || 'Failed to update user status', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['snackbar-error']
        });
        }
      },
      error: (err) => {
        console.error(err);
        //alert('Error updating user status');
          this.snackbar.open('Error updating user status', 'Close', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
        panelClass: ['snackbar-error']
      });
    
      }
    });
  }
}
