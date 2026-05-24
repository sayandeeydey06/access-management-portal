import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup;

  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {

    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });

  }

  ngOnInit(): void {

    const user = localStorage.getItem('user');

    if (user) {
      this.router.navigate(['/dashboard']);
    }

  }

  onLogin() {

    if (this.loginForm.invalid) {
      alert('Please fill all fields');
      return;
    }

    this.isLoading = true;

    this.http.post('http://localhost:5000/api/login', this.loginForm.value)
      .subscribe({

        next: (response: any) => {

          this.isLoading = false;

          alert('Login Successful');

          localStorage.setItem('user', JSON.stringify(response.user));

          this.router.navigate(['/dashboard']);

        },

        error: (error) => {

          this.isLoading = false;

          alert(error.error.message);

        }

      });

  }

}