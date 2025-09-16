import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../service/auth.service';
import { signupDatas } from '../interfaces/auth';
import { MatDialog } from '@angular/material/dialog';
import { GenericDialogComponent } from '../../generic-dialog/generic-dialog/generic-dialog.component';
import { Title } from 'chart.js';

@Component({
  selector: 'app-usersignup',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink],
  templateUrl: './usersignup.component.html',
  styleUrls: ['./usersignup.component.css']
})
export class UsersignupComponent {

  // ✅ Use camelCase for Angular form controls
  userSignup: FormGroup = new FormGroup({
    userName: new FormControl('', Validators.required),
    userEmail: new FormControl('', [Validators.required, Validators.email]),
    userPassword: new FormControl('', [
      Validators.required,
      Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,30}$')
    ])
  });

  private authService = inject(AuthService);
  private router = inject(Router);
    private dialog = inject(MatDialog);

  onSignup() {
    if (this.userSignup.invalid) {
      alert();
      this.dialog.open(GenericDialogComponent,{
            data: { title: 'Validation Error', message: 'Please fill all required fields correctly' }
   
        })
      return;
    }

    // ✅ Map camelCase form controls to backend PascalCase DTO
    const postData: signupDatas = {
      UserName: this.userSignup.value.userName.trim(),
      UserEmail: this.userSignup.value.userEmail.trim().toLowerCase(),
      UserPassword: this.userSignup.value.userPassword.trim(),
      UserRole: 'user',
      CreatedAt: new Date().toISOString(),
      Active: true
    };

    this.authService.getUsersignup(postData).subscribe({
      next: (res) => {
        this.dialog.open(GenericDialogComponent,{
            data: { title: 'Signup Successful 🎉', message: 'Your account has been created. Please login.' }
   
        })
        //alert('Signup successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        if (err.status === 409) {
          //alert('Email already exists. Please use a different email.');
           this.dialog.open(GenericDialogComponent, {
            data: { title: 'Email Exists ❌', message: 'This email is already registered. Please use another email.' }
          });
        } else {
          console.error(err);
          //alert('Something went wrong. Please try again.');
             this.dialog.open(GenericDialogComponent, {
            data: { title: 'Error ⚠️', message: 'Something went wrong. Please try again.' }
          });
        }
      }
    });
  }
}
