import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { timeout } from 'rxjs';
import { PostServiceService } from '../../services/PostService/post-service.service';
import { AuthServiceService } from '../../services/AuthService/auth-service.service';

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {
  posts: any[] = []; // Holds the list of posts
  pageNumber: number = 1;
  pageSize: number = 3;
  totalPages: number = 0;
  sortBy: string = 'id';
  sortType: string = 'desc';


  currentComment: string = '';  
  showCommentInput: boolean = false;  

  @Input() isUserSpecific: boolean = false;
  

  // The post for which the comment is being added
  selectedPostId: number | null = null;

  loggedInUsername: string = ''; 

  constructor(private postService: PostServiceService,private authService:AuthServiceService) {}

  ngOnInit() {

    const username = this.authService.getUsername();
  if (username) {
    this.loggedInUsername = username;
  } else {
    console.error('Error: Unable to fetch the logged-in user details.');
  }
    // Fetch posts from the API
    this.fetchPosts();
  }
  fetchPosts(): void {

    const apiCall = this.isUserSpecific
        ? this.postService.getUserPosts(this.pageNumber, this.pageSize, this.sortBy, this.sortType)
        : this.postService.getPosts(this.pageNumber, this.pageSize, this.sortBy, this.sortType);


     apiCall.pipe(timeout(5000)).subscribe(
      response => {
        this.posts = response.content;
        this.totalPages = response.totalPages;

        this.posts.forEach(post => {
          // Fetch the image directly from the API for each post
          this.fetchImage(post);
        });
      },
      error => {
        console.error('Error fetching posts:', error);
      }
    );
  }

  
  // Method to fetch image for a given post
  fetchImage(post: any): void {
    this.postService.getImage(post.imageName).pipe(
      timeout(5000) // 5 seconds timeout
    ).subscribe(
      (imageBlob:Blob) => {
        if (imageBlob) {
          

          
          post.imageUrl = `http://localhost:8282/api/posts/image/${post.imageName}`;
        }
      },
      error => {
        console.error(`Error fetching image for post ${post.id}:`, error);
      }
    );
  }

  changePage(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages) {
      this.pageNumber = newPage;
      this.fetchPosts();
    }
  }

  changePageSize(newSize: number): void {
    this.pageSize = newSize;
    this.pageNumber = 1; // Reset to the first page
    this.fetchPosts();
  }

  changeSorting(newSortBy: string, newSortType: string): void {
    this.sortBy = newSortBy;
    this.sortType = newSortType;
    this.pageNumber = 1; // Reset to the first page
    this.fetchPosts();
  }

    toggleComments(post: any): void {
    
    post.showComments = !post.showComments;
  }

  
  onAddComment(postId: number): void {
    this.selectedPostId = postId;
    this.showCommentInput = true;  // Show the input form
  }

  // Method to handle comment submission
  submitComment(): void {
    // Check if comment content is empty
    if (!this.currentComment.trim()) {
      alert('Comment cannot be empty!');
      return;
    }
  
    // Prepare the comment data
    const comment = {
      content: this.currentComment
    };
  
    // Ensure selectedPostId is set before proceeding
    if (this.selectedPostId !== null) {
      // Send the comment data to the API for the selected post
      this.postService.addComment(this.selectedPostId, comment).pipe(
        timeout(5000) // 5 seconds timeout
      ).subscribe(
        (response) => {
          console.log('Comment added:', response);
          
          // Reset comment input after successful submission
          this.currentComment = '';
          this.showCommentInput = false;
  
          
          const post = this.posts.find(p => p.id === this.selectedPostId);
          if (post) {
            post.comments.push(response);  // Assuming response contains the new comment
          }
        },
        (error) => {
          console.error('Error adding comment:', error);
        }
      );
    } else {
      console.error('No post selected for commenting');
    }
  }

  cancelComment(): void {
    this.currentComment = '';
    this.showCommentInput = false;
  }


  confirmDeleteComment(commentId: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this comment?');
    if (confirmed) {
      this.deleteComment(commentId);
    }
  }
  
  deleteComment(commentId: number): void {
    this.postService.deleteComment(commentId).subscribe(
      () => {
        console.log('Comment deleted successfully');
        // Update the UI: Remove the deleted comment from the relevant post
        this.posts.forEach(post => {
          post.comments = post.comments.filter((comment: { id: number; }) => comment.id !== commentId);
        });
      },
      error => {
        console.error('Error deleting comment:', error);
        alert('Failed to delete the comment. Please try again.');
      }
    );
  }

  confirmDeletePost(postId: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this post?');
    if (confirmed) {
      this.deletePost(postId);
    }
  }
  
  deletePost(postId: number): void {
    this.postService.deletePost(postId).subscribe(
      () => {
        console.log('Post deleted successfully');
        // Update the UI: Remove the deleted post from the list
        this.posts = this.posts.filter(post => post.id !== postId);
      },
      error => {
        console.error('Error deleting post:', error);
        alert('Failed to delete the post. Please try again.');
      }
    );
  }
  

}
