import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AuthServiceService } from '../AuthService/auth-service.service';

@Injectable({
  providedIn: 'root'
})
export class CreatePostService {
  
  private getAllCategoriesApiUrl = 'http://localhost:8282/api/categories/'; 

  constructor(private http: HttpClient,private authService:AuthServiceService) {}

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(this.getAllCategoriesApiUrl).pipe(
      map(categories => categories.map(category => ({
        id: category.id, 
        title: category.title,
        description: category.description
      })))
    );
}

createPost(postData: FormData,categoryId: number): Observable<any> {
  const userId=this.authService.getUserId();
  
  return this.http.post<any>(`http://localhost:8282/api/user/${userId}/category/${categoryId}/posts/image`, postData);
}
}
