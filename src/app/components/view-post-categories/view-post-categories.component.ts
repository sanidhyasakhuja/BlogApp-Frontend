import { Component, OnInit } from '@angular/core';
import { CategoryServiceService } from '../../services/CategoryService/category-service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-post-categories',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './view-post-categories.component.html',
  styleUrl: './view-post-categories.component.css'
})
export class ViewPostCategoriesComponent implements OnInit {

  categories: any[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';
  
  isAddingCategory: boolean = false; // Tracks if the user is adding a new category
  newCategory: { title: string; description: string } = { title: '', description: '' };

  constructor(private categoryService: CategoryServiceService) {}

  ngOnInit(): void {
    this.fetchCategories();
  }

  fetchCategories(): void {
    this.categoryService.getCategories().subscribe(
      (data) => {
        this.categories = data;
        this.isLoading = false;
      },
      (error) => {
        console.error('Error fetching categories:', error);
        this.errorMessage = 'Failed to load categories.';
        this.isLoading = false;
      }
    );
  }

  deleteCategory(categoryId: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this category?');
    if (confirmed) {
      this.categoryService.deleteCategory(categoryId).subscribe(
        () => {
          this.categories = this.categories.filter((category) => category.id !== categoryId);
          alert('Category deleted successfully!');
        },
        (error) => {
          console.error('Error deleting category:', error);
          alert('Failed to delete category. Please try again later.');
        }
      );
    }
  }

  startAddingCategory(): void {
    this.isAddingCategory = true;
    this.newCategory = { title: '', description: '' };
  }

  // Save the new category
  saveNewCategory(): void {
    if (!this.newCategory.title.trim() || !this.newCategory.description.trim()) {
      alert('Both Title and Description are required.');
      return;
    }

    this.categoryService.addCategory(this.newCategory).subscribe(
      (createdCategory) => {
        this.categories.push(createdCategory); // Add the new category to the list
        this.isAddingCategory = false;
        alert('Category added successfully!');
      },
      (error) => {
        console.error('Error adding category:', error);
        alert('Failed to add category. Please try again later.');
      }
    );
  }

  // Cancel adding a new category
  cancelAddingCategory(): void {
    this.isAddingCategory = false;
  }


}
