
import { MenubarModule } from 'primeng/menubar';

import { Component, Input, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { Ripple } from 'primeng/ripple';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    MenubarModule,
    BadgeModule,
    AvatarModule,
    InputTextModule,
    Ripple,
    CommonModule,
    RouterLink
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  items: MenuItem[] | undefined;
  @Input() title = '';
  @Input() showAvatar = false;
  @Input() showRow = false;
  @Input() showBack = false;

  // avatarUrl = 'assets/avatar.png';

  goBack() {
    history.back();
  }
  ngOnInit() {
    this.items = [
      // {
      //   label: '',
      //   icon: 'pi pi-search',
      //   // badge: '3',
      //   // items: [
      //   //   {
      //   //     label: 'Core',
      //   //     icon: 'pi pi-bolt',
      //   //     shortcut: '⌘+S',
      //   //   },
      //   //   {
      //   //     label: 'Blocks',
      //   //     icon: 'pi pi-server',
      //   //     shortcut: '⌘+B',
      //   //   },
      //   //   {
      //   //     separator: true,
      //   //   },
      //   //   {
      //   //     label: 'UI Kit',
      //   //     icon: 'pi pi-pencil',
      //   //     shortcut: '⌘+U',
      //   //   },
      //   // ],
      // },

      {
        label: 'الفواتير',
        icon: 'pi  pi-user',
      },
      {
        label: 'الفواتير',
        icon: 'pi   pi-users',
      },
      {
        label: 'الفواتير',
        icon: 'pi  pi-receipt',
      },
      {
        label: 'Home',
        icon: 'pi pi-home',
      },
    ];
  }
}
