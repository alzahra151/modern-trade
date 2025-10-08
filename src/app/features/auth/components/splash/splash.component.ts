import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
@Component({
  selector: 'app-splash',
  standalone: true,
  imports: [ButtonModule, CardModule, CommonModule],
  templateUrl: './splash.component.html',
  styleUrl: './splash.component.scss',
})
export class SplashComponent {
  companies = [
    {
      name: 'شركة الفاتح',
      slug: 'fateh',
      logo: '/assets/images/modrenTrade.png',
    },
    {
      name: 'شركة مودرن تريد',
      slug: 'modern-trade',
      logo: '/assets/images/modrenTrade.png',
    },
  ];

  constructor(private router: Router) {}

  goToSignup(company: string) {
    this.router.navigate(['/signup', company]);
  }
}
