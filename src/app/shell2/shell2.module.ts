import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Shell2Component } from './shell2.component';
import {FormComponent} from "./form/form.component";
import {HomeComponent} from "./home/home.component";
import {ProfileComponent} from "./profile/profile.component";

@NgModule({
  declarations: [
    Shell2Component
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild([
      {path: '', component: Shell2Component},
      {path: 'form', component: FormComponent},
      {path: 'home', component: HomeComponent},
      {path: 'profile', component: ProfileComponent},
    ])
  ]
})
export class Shell2Module { }
