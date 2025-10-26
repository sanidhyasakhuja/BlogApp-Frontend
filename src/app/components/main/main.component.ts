import { Component, HostListener, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthServiceService } from '../../services/AuthService/auth-service.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterOutlet,RouterLink,CommonModule,RouterLinkActive],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent implements OnInit {

  userName: string | null = null;
  isDropdownVisible = false;

  constructor(
    private authService: AuthServiceService,
    private router: Router
  
  ) {}

  ngOnInit(): void {
    this.userName = this.authService.getUsername(); 
  }
  logout(): void {
    this.authService.logout(); // Clear the token
    this.router.navigateByUrl('login'); // Redirect to login page
  }

  toggleDropdown(event: MouseEvent): void {
    event.stopPropagation(); // Prevent the click from propagating to document
    this.isDropdownVisible = !this.isDropdownVisible; // Toggle dropdown visibility
  }

  closeDropdown(): void {
    this.isDropdownVisible = false; // Close dropdown manually
  }

  @HostListener('document:click', ['$event'])
  closeDropdownOnClickOutside(event: MouseEvent): void {
    const targetElement = event.target as HTMLElement; 
    const isClickInsideNavbar = targetElement.closest('.navbar'); 
    const isDropdownToggle = targetElement.closest('.user-profile');

    if (!isDropdownToggle && (!isClickInsideNavbar || this.isDropdownVisible)) {
      this.isDropdownVisible = false; // Close dropdown on outside click or navbar click
    }
  }

  isAdmin(): boolean {
    const roles = this.authService.getUserRole(); // Fetch roles
    return roles ? roles.includes('ADMIN') : false; 
  }
}
