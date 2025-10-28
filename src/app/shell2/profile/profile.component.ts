import { Component } from '@angular/core';
import {DataService} from "../../service/data.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  userData: any = null;

  constructor(
    private router: Router,
    private dataService: DataService
  ) {}

  ngOnInit() {
    this.userData = this.dataService.getUserData();
  }

  getUserInitials(): string {
    if (this.userData?.name) {
      const names = this.userData.name.split(' ');
      if (names.length >= 2) {
        return names[0][0].toUpperCase() + names[names.length - 1][0].toUpperCase();
      }
      return names[0][0].toUpperCase();
    }
    return 'U';
  }

  updateProfile() {
    this.router.navigate(['/shell2/form']);
  }
}
