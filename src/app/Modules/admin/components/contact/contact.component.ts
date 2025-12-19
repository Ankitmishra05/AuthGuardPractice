import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface ContactInfo {
  icon: string;
  title: string;
  value: string;
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup;
  submitted = false;

  heroData = {
    title: 'Contact Us',
    subtitle: 'We would love to hear from you. Let’s talk!',
  };

  contactInfo: ContactInfo[] = [
    {
      icon: 'bi bi-geo-alt',
      title: 'Address',
      value: 'mumbai, Maharastra, India',
    },
    {
      icon: 'bi bi-envelope',
      title: 'Email',
      value: 'support@technova.com',
    },
    {
      icon: 'bi bi-telephone',
      title: 'Phone',
      value: '+91 98765 43210',
    },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  submitForm() {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }

    console.log('Form Data:', this.contactForm.value);
    alert('Message sent successfully!');
    this.contactForm.reset();
    this.submitted = false;
  }

  get f() {
    return this.contactForm.controls;
  }
}
