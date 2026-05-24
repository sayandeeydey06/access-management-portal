import { adminGuard } from './guards/admin-guard';
import { authGuard } from './guards/auth-guard';
import { Routes } from '@angular/router';
import { ManageUsersComponent } from './admin/manage-users/manage-users';
import { LoginComponent } from './auth/login/login';
import { HomeComponent } from './dashboard/home/home';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
  path: 'dashboard',
  component: HomeComponent,
  canActivate: [authGuard]
},
{
  path: 'admin',
  component: ManageUsersComponent,
  canActivate: [adminGuard]
}
];