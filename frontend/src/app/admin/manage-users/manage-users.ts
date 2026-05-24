import { RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.css'
})
export class ManageUsersComponent {

  users = [
    {
      username: 'admin',
      role: 'Admin'
    },
    {
      username: 'user',
      role: 'General User'
    }
  ];

  newUsername = '';

  newRole = '';

  addUser() {

    if (!this.newUsername || !this.newRole) {
      alert('Please fill all fields');
      return;
    }

    this.users.push({
      username: this.newUsername,
      role: this.newRole
    });

    this.newUsername = '';
    this.newRole = '';

  }

  deleteUser(index: number) {

    this.users.splice(index, 1);

  }

}