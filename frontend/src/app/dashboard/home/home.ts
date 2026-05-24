import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {

  user: any;

  records: any[] = [];

  isLoading = true;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {

    const storedUser = localStorage.getItem('user');

    if (storedUser) {
      this.user = JSON.parse(storedUser);
    }

    this.loadRecords();

  }

  loadRecords() {

    this.http.get<any[]>('http://localhost:5000/api/records')
      .subscribe({

        next: (response) => {

          this.records = response;

          this.isLoading = false;

        },

        error: () => {

          this.isLoading = false;

        }

      });

  }

  logout() {

    localStorage.removeItem('user');

    this.router.navigate(['/']);

  }

}