import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable} from 'rxjs';
import { AuthServiceService } from '../AuthService/auth-service.service';

interface SimplePostResponse {
  content: any[]; // Replace `any[]` with specific type if needed
  totalPages: number;
}

@Injectable({
  providedIn: 'root'
})
export class PostServiceService {

  private getAllPostsApiUrl = 'http://localhost:8282/api/posts'; 
  private getImageApiUrl = 'http://localhost:8282/api/posts/image'; 

  constructor(private http: HttpClient, private authService:AuthServiceService) {}

  // Get all posts
  getPosts(pageNumber: number = 1, pageSize: number = 3, sortBy: string = 'id', sortType: string = 'asc'): Observable<SimplePostResponse> {
    return this.http.get<SimplePostResponse>(`${this.getAllPostsApiUrl}?pageNumber=${pageNumber}&pageSize=${pageSize}&sortBy=${sortBy}&sortType=${sortType}`);
  }

  // Get image by imageName
  getImage(imageName: string): Observable<Blob> {
    const imageUrl = `${this.getImageApiUrl}/${imageName}`; // Assuming this is the correct path to fetch images
    return this.http.get(imageUrl, { responseType: 'blob' });
  }

  addComment(postId: number, comment: any): Observable<any> {
    const userId=this.authService.getUserId();
    console.log(userId);
    return this.http.post(`http://localhost:8282/api/user/${userId}/post/${postId}/comments`, comment);
  }

  deleteComment(commentId: number): Observable<any> {
    const url = `http://localhost:8282/api/${commentId}/comments`; // Replace with your API endpoint
    return this.http.delete(url);
  }

  getUserPosts(pageNumber: number, pageSize: number, sortBy: string, sortType: string): Observable<SimplePostResponse> {
    const userId = this.authService.getUserId(); 
    const url = `http://localhost:8282/api/user/${userId}/posts?pageNumber=${pageNumber}&pageSize=${pageSize}&sortBy=${sortBy}&sortType=${sortType}`;
    return this.http.get<SimplePostResponse>(url);
}

deletePost(postId: number): Observable<any> {
  const url = `http://localhost:8282/api/posts/${postId}`; 
  return this.http.delete(url);
}
  }
