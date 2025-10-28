import { Component } from '@angular/core';
import {Router} from "@angular/router";
import {DataService} from "../../service/data.service";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss'
})
export class FormComponent {

  formData = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  submittedData: any = null;

  constructor(
    private router: Router,
    private dataService: DataService
  ) {}

  submitForm() {
    if (this.formData.name && this.formData.email) {
      this.submittedData = { ...this.formData };
      this.dataService.setUserData(this.submittedData);
      alert('Thông tin đã được gửi thành công!');
      this.router.navigate(['/shell2/profile']);
    } else {
      alert('Vui lòng điền đầy đủ họ tên và email!');
    }
  }

  resetForm() {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      address: ''
    };
    this.submittedData = null;
  }
}
