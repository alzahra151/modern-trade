import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ActivatedRoute } from '@angular/router';
import { TabViewModule } from 'primeng/tabview';
@Component({
  selector: 'app-singup',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TabViewModule,
    ButtonModule,
    InputTextModule,
    CommonModule,
  ],
  templateUrl: './singup.component.html',
  styleUrl: './singup.component.scss',
})
export class SingupComponent {
  signupForm: FormGroup;
  activeIndex = 0;

  constructor(private fb: FormBuilder) {
    this.signupForm = this.fb.group(
      {
        name: ['', Validators.required],
        phone: ['', Validators.required],
        national_id: ['', [Validators.required, Validators.minLength(16)]],
        car_type: ['', Validators.required],
        branch_name: ['', Validators.required],
        area_name: ['', Validators.required],
        password: ['', Validators.required],
        confirmPassword: ['', Validators.required],
      },
      {
        validator: this.passwordMatchValidator,
      }
    );
  }
  passwordMatchValidator: ValidatorFn = (
    form: AbstractControl
  ): ValidationErrors | null => {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;

    if (password && confirmPassword && password !== confirmPassword) {
      return { mismatch: true }; // ✅ ده المفتاح اللي حنستخدمه في الـ template
    }
    return null;
  };
  goNext() {
    // if (
    //   // this.signupForm.get('name')?.invalid &&
    //   // this.signupForm.get('phone')?.invalid
    // ) {
      this.activeIndex = 1; // move to next tab
    // } else {
    //   this.signupForm.markAllAsTouched();
    // }
  }

  goPrev() {
    this.activeIndex = 0; // back to first tab
  }

  onSubmit() {
    if (this.signupForm.valid) {
      console.log(this.signupForm.value);
      // TODO: send data to API
    } else {
      this.signupForm.markAllAsTouched();
    }
  }
}
