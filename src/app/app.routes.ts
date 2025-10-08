import { Routes } from '@angular/router';
import { SingupComponent } from './features/auth/components/singup/singup.component';
import { SplashComponent } from './features/auth/components/splash/splash.component';
import { HomeComponent } from './features/home/components/home/home.component';
import { LayoutComponent } from './features/home/components/layout/layout.component';

export const routes: Routes = [
  { path: '', component: SplashComponent },
  { path: 'signup/:company', component: SingupComponent },
  {
    path: 'home',
    component: LayoutComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
        data: { showAvatar: true, title: 'الرئسية', showBack:false },
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
