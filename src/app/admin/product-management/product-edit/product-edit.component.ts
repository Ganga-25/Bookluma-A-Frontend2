import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Products } from '../../../authenticationmodule/interfaces/auth';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GenericDialogComponent } from '../../../generic-dialog/generic-dialog/generic-dialog.component';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {
  productId!: number;
  product!: Products;
  productForm!: FormGroup;

  existingImages: string[] = []; // Already uploaded images
  selectedFiles: File[] = [];    // Newly added images

  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProduct();
  }

  loadProduct() {
    this.productService.getProductById(this.productId).subscribe({
      next: (product) => {
        this.product = product;
        this.existingImages = Array.isArray(product.imageBase64) ? product.imageBase64 : [];
        this.initForm(product);
      },
      error: (err) => console.error('Error loading product:', err)
    });
  }

  initForm(product?: Products) {
    this.productForm = this.fb.group({
      title: [product?.title || '', Validators.required],
      author: [product?.author || '', Validators.required],
      price: [product?.price || 0, Validators.required],
      categoryId: [product?.categoryId || '', Validators.required],
      description: [product?.description || '', Validators.required],
      stock: [product?.stock || 0, Validators.required],
      rating: [product?.rating || 0, Validators.required],
      isActive: [product?.isActive || false]
    });
  }

  // Handle new file selection
  onFileChange(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.selectedFiles.push(...Array.from(target.files));
    }
  }

  // Remove newly added file before update
  removeSelectedFile(index: number) {
    this.selectedFiles.splice(index, 1);
  }

  // Remove already existing image (optional)
  removeExistingImage(index: number) {
    this.existingImages.splice(index, 1);
  }

  // Update product with FormData
  onUpdate() {
    if (!this.productForm.valid) {
     this.dialog.open(GenericDialogComponent, {
        data: {
          title: 'Validation Error ⚠️',
          message: 'Please fill all required fields correctly.'
        }
      });
      return;
    }

    const formData = new FormData();

    // Append all form fields correctly
    Object.entries(this.productForm.value).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value.toString());
      }
    });

    // Append new images
    this.selectedFiles.forEach(file => formData.append('Uploadimage', file, file.name));

    this.productService.updateProductWithFiles(this.productId, formData).subscribe({
      next: () => {
       this.dialog.open(GenericDialogComponent, {
          data: {
            title: 'Product Updated ✅',
            message: 'The product was updated successfully.'
          }
        });
        this.loadProduct();
        this.selectedFiles = [];
      },
      error: (err) => {
        console.error('Update failed', err);
        this.dialog.open(GenericDialogComponent, {
          data: {
            title: 'Update Failed ❌',
            message: 'Something went wrong while updating the product.'
          }
        });
      }
    });
  }

  navigateToAdd() {
    this.router.navigate(['/admin/products/add']);
  }

  // Toggle isActive safely via backend
  toggleActive() {
  this.productService.deactivateProduct(this.productId).subscribe({
    next: (res: any) => {
      const newStatus = !this.productForm.get('isActive')?.value;
      this.productForm.patchValue({ isActive: newStatus });
       this.snackBar.open(
          `Product ${newStatus ? 'activated ✅' : 'deactivated ⚠️'} successfully.`,
          'Close',
          { duration: 3000 }
        );
          },
    error: (err) => {
      console.error(err);
       this.snackBar.open('Failed to change product status ❌', 'Close', { duration: 3000 });

    }
  });
}

}
