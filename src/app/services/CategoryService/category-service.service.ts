import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryServiceService {

  private categoryApiUrl = 'http://localhost:8282/api/categories/';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(this.categoryApiUrl);
  }

  deleteCategory(categoryId: number): Observable<any> {
    const deleteApiUrl = `${this.categoryApiUrl}${categoryId}`;
    return this.http.delete(deleteApiUrl);
  }

  addCategory(category: { title: string; description: string }): Observable<any> {
    return this.http.post<any>(this.categoryApiUrl, category);
  }
}
