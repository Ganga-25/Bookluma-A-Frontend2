import { Component, inject } from '@angular/core';
import { Router, RouterModule, RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../service/auth.service';
import { loginDatas } from '../interfaces/auth';
import jwtDecode from 'jwt-decode';   // ✅ v3.x
import { MatDialog } from '@angular/material/dialog';
import { GenericDialogComponent } from '../../generic-dialog/generic-dialog/generic-dialog.component';
  // ✅ Correct import

interface MyJwtPayload {
  userId: string;        // userId
  userName: string;   // username/email
  userRole: string; 
  exp: number; 
  iss: string; 
  aud: string; 
}

@Component({
  selector: 'app-userlogin',
  standalone: true,
  imports: [RouterModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './userlogin.component.html',
  styleUrls: ['./userlogin.component.css']
})
export class UserloginComponent {
  userLogin: loginDatas = { UserEmail: '', UserPassword: '' };

  private authService = inject(AuthService);
  private router = inject(Router);
   private dialog = inject(MatDialog);

  onLogin() {
    if (!this.userLogin.UserEmail || !this.userLogin.UserPassword) {
      alert('Please enter both email and password.');
      return;
    }

    const loginData: loginDatas = {
      UserEmail: this.userLogin.UserEmail.trim().toLowerCase(),
      UserPassword: this.userLogin.UserPassword.trim()
    };

    this.authService.getUserdata(loginData).subscribe({
      next: (res: any) => {
         if (res.statusCode !== 200 || !res.token) {
        this.dialog.open(GenericDialogComponent, {
          data: { title: 'Invalid Login ❌', message: res.message || 'Invalid email or password.' }
        });  return;
        }

        // ✅ Store token
        localStorage.setItem('token', res.token);

        // ✅ Decode JWT token
        const decoded = jwtDecode<MyJwtPayload>(res.token);

        localStorage.setItem('userId', decoded.userId);
        localStorage.setItem('userName', decoded.userName);
        localStorage.setItem('userRole', decoded.userRole);

        this.authService.updateCartCount();

         this.dialog.open(GenericDialogComponent, {
        data: { title: 'Login Successful 🎉', message: `Welcome back, ${decoded.userName}!` }
      });

        // ✅ Navigate based on role
        if (decoded.userRole === 'user') {
          this.router.navigate(['/home']);
        } else if (decoded.userRole === 'admin') {
          this.router.navigate(['/admin']);
        }
      },
      error: (err) => {
        console.error(err);
        alert('Something went wrong. Please try again.');
      }
    });
  }
}
