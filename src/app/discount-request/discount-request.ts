import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {Form } from '../form';
import { NgStyle } from '@angular/common';


@Component({
  selector: 'app-discount-request',
  standalone: true,
  imports: [ReactiveFormsModule,NgStyle],
  templateUrl: './discount-request.html',
  styleUrl: './discount-request.css',
})
export class DiscountRequest {
  language: string;
  daysSinceLastRequest: number | null = null;

  constructor(private form: Form) {
    this.language = this.form.returnLanguage();

  }

  arnonaForm = new FormGroup({
    name: new FormControl(''),
    phone: new FormControl(''),
    address: new FormControl(''),
    children: new FormControl(0),
    income: new FormControl(0),
    notes: new FormControl('')
  });

  sendRequest() {
    console.log(this.arnonaForm.value);
    this.daysSinceLastRequest = this.form.sendDate(new Date());
  }
}
