import { faEnvelope } from './../../../../node_modules/@fortawesome/free-solid-svg-icons/faEnvelope.d';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {

  faEnvelope = faEnvelope;

  forgotForm: FormGroup;
  isLoading = false;
  successMsg = '';

  constructor(private fb: FormBuilder) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMsg = '';


    setTimeout(() => {
      this.isLoading = false;
      this.successMsg = 'Password reset link has been sent to your email.';
      this.forgotForm.reset();
    }, 2000);

  }



}
