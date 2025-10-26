import { Component } from '@angular/core';
import { PostComponent } from '../post/post.component';

@Component({
  selector: 'app-user-post',
  standalone: true,
  imports: [PostComponent],
  template: `
    <app-post [isUserSpecific]="true"></app-post>
  `,
  styles: []
})
export class UserPostComponent {

}
