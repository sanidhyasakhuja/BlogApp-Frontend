import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreatePostService } from '../../services/CreatePost/create-post.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.css'
})
export class CreatePostComponent implements OnInit{

    postForm: FormGroup;
    selectedImage: File | null = null;
    categories: any[] = [];
    imagePreviewUrl: string | null = null;

    showPopup: boolean = false;
    popupType: 'success' | 'error' = 'success';
    popupMessage: string = '';
  

    constructor(private fb: FormBuilder, 
        private createPostService: CreatePostService,
        private router:Router) {
        this.postForm = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(3),Validators.maxLength(50)]],
            content: ['', [Validators.required]],
            category: ['', Validators.required],
            image: [null]
        });
    }

    ngOnInit(): void {
        this.loadCategories();
      }

      loadCategories(): void {
        this.createPostService.getCategories().subscribe(
          (categories: { id: number, title: string, description: string }[]) => {
            this.categories = categories;
          },
          (error) => {
            console.error('Error fetching categories:', error);
          }
        );
      }

      onFileChange(event: any) {
        const file = event.target.files[0];
        if (file) {
          const isValidImage = this.validateImage(file);
          if (isValidImage) {
            this.selectedImage = file;
    
            // Create an image preview
            const reader = new FileReader();
            reader.onload = () => {
              this.imagePreviewUrl = reader.result as string;
            };
            reader.readAsDataURL(file);
          } else {
            alert("Only images under 10MB are allowed.");
            event.target.value = ''; 
            this.removeImage(); 
          }
        }
      }


    
      validateImage(file: File): boolean {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
        const maxSize = 10 * 1024 * 1024; // 10MB
    
        return allowedTypes.includes(file.type) && file.size <= maxSize;
      }
  

    removeImage() {
        this.selectedImage = null;
        this.imagePreviewUrl = null;
        const fileInput = document.getElementById('image') as HTMLInputElement;
        if (fileInput) {
          fileInput.value = ''; 
        }
      }

      onSubmit(): void {
        if (this.postForm.valid) {
    
          
          const categoryId = this.postForm.value.category;
          
            const formData = new FormData();
            formData.append('postDTO', JSON.stringify({
                title: this.postForm.value.title,
                content: this.postForm.value.content
              }));
            if (this.selectedImage) {
              formData.append('image', this.selectedImage);
            }
            this.createPostService.createPost(formData, categoryId).subscribe(
                (response) => {
                    this.showPopupMessage('success', 'Post created successfully!');
        },
        (error) => {
            this.showPopupMessage('error', 'An error occurred. Please try again.');
        }
      );
          }
        }
    
        onReset() {
            this.resetForm();
          }
        
          resetForm() {
            this.postForm.reset();
            this.selectedImage = null;
            this.imagePreviewUrl = null;
          }

          showPopupMessage(type: 'success' | 'error', message: string): void {
            this.popupType = type;
            this.popupMessage = message;
            this.showPopup = true;
        
            setTimeout(() => {
              if (type === 'success') {
                this.onPopupAction(); 
              }
            }, 5000); 
          }
        
          onPopupAction(): void {
            this.showPopup = false;
            if (this.popupType === 'success') {
              this.postForm.reset();
              this.router.navigateByUrl('blog'); // Redirect to blog page
            }
          }
        
          
        }