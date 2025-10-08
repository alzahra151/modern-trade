import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { ActivatedRoute, NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent {
  title = '';
  subtitle = '';
  showAvatar = false;
  showRow = false;
  showBack = false;
  constructor(private router: Router, private route: ActivatedRoute) {}
  ngOnInit() {
    this.route.firstChild?.data.subscribe((data) => {
      console.log('test')
      this.title = data['title'] || '';
       console.log(this.title);
      this.showAvatar = !!data['showAvatar'];
      this.showRow = !!data['showRow'];
      this.showBack = !!data['showBack'];
    });
  }

  getDeepestChild(route: ActivatedRoute) {
    let r = route;
    while (r.firstChild) r = r.firstChild;
    return r;
  }

  goBack() {
    history.back();
  }
}
