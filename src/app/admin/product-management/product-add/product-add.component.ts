import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../product.service';
import { Router } from '@angular/router';
import { Products } from '../../../authenticationmodule/interfaces/auth';
import { CommonModule, NgIf } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { GenericDialogComponent } from '../../../generic-dialog/generic-dialog/generic-dialog.component';

@Component({
  selector: 'app-product-add',
  standalone:true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.css']
})
export class ProductAddComponent implements OnInit {
  addProductForm!: FormGroup;
  selectedFile: File[]=[];
  private dialog = inject(MatDialog);
  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.addProductForm = this.fb.group({
      title: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      categoryId: ['', Validators.required],
      description: ['', Validators.required],
      author: ['', Validators.required],
      // imageBase64 removed from form, handled separately
    });
  }

  onFileSelected(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    for (let i = 0; i < target.files.length; i++) {
      this.selectedFile.push(target.files[i]);
    }
  }
}

  

  // Remove newly added file before update
  removeSelectedFile(index: number) {
    this.selectedFile.splice(index, 1);
  }
submit(): void {
  if (this.addProductForm.invalid) {
    this.dialog.open(GenericDialogComponent, {
        data: {
          title: 'Missing Fields ⚠️',
          message: 'Please fill all required fields before submitting.'
        }
      });
    return;
  }

  const formValue = this.addProductForm.value;
  const formData = new FormData();

  formData.append('title', formValue.title);
  formData.append('price', formValue.price);
  formData.append('categoryId', formValue.categoryId);
  formData.append('description', formValue.description);
  formData.append('author', formValue.author);

  // append multiple files
  this.selectedFile.forEach(file => {
    formData.append('Uploadimage', file);
  });

  this.productService.addProductWithFiles(formData).subscribe({
    next: () => {
      //alert('Product added successfully');
      this.dialog.open(GenericDialogComponent, {
          data: {
            title: 'Product Added 🎉',
            message: 'The product was added successfully!'
          }
        });
      this.router.navigate(['/admin/products']);
    },
    error: (err) => {
      console.error(err);
      //alert('Error adding product');
      this.dialog.open(GenericDialogComponent, {
          data: {
            title: 'Error ❌',
            message: 'There was a problem adding the product. Please try again.'
          }
        });
    }
  });
}

}
