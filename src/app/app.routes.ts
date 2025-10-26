import { Routes } from '@angular/router';
import { PostComponent } from './components/post/post.component';
import { LoginComponent } from './components/login/login.component';
import { MainComponent } from './components/main/main.component';
import { authGuardGuard } from './services/AuthGuard/auth-guard.guard';
import { CreatePostComponent } from './components/create-post/create-post.component';
import { UserPostComponent } from './components/user-post/user-post.component';
import { ViewPostCategoriesComponent } from './components/view-post-categories/view-post-categories.component';
import { RegisterComponent } from './components/register/register.component';


export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: '',
    canActivate: [authGuardGuard],
    component: MainComponent,
    children: [
      { path: 'blogs', component: PostComponent },
      { path: 'create-post', component: CreatePostComponent },
      { path: 'user-post', component: UserPostComponent },
      { path: 'view-post-categories', component: ViewPostCategoriesComponent }
    ]
  },

  { path: '**', redirectTo: 'login' }
];
