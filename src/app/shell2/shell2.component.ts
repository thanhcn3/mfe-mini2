import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shell2',
  standalone: false,
  templateUrl: './shell2.component.html',
  styleUrls: ['./shell2.component.scss']
})
export class Shell2Component {
  menuItems = [
    { id: 'home', label: 'Trang chủ', route: '/shell2/home' },
    { id: 'form', label: 'Biểu mẫu', route: '/shell2/form' },
    { id: 'profile', label: 'Hồ sơ', route: '/shell2/profile' },
    { id: 'settings', label: 'Cài đặt', route: '/shell2/settings' },
    { id: 'about', label: 'Giới thiệu', route: '/shell2/about' }
  ];

  constructor(public router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }
}
