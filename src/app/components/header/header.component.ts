import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;
  currentRoute: string = '';
  notifications = [
    { id: 1, message: 'New violation detected at Camera 1', time: '2 min ago', type: 'warning' },
    { id: 2, message: 'Camera 3 is back online', time: '5 min ago', type: 'success' },
    { id: 3, message: 'High traffic detected at Main Intersection', time: '10 min ago', type: 'info' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentRoute = this.getRouteTitle(event.url);
      });
  }

  getRouteTitle(url: string): string {
    const routeMap: { [key: string]: string } = {
      '/dashboard': 'Dashboard',
      '/live-monitor': 'Live Monitor',
      '/detection-logs': 'Detection Logs',
      '/violations': 'Violations',
      '/number-plates': 'Number Plates',
      '/cameras': 'Cameras',
      '/devices': 'Devices',
      '/admin-settings': 'Admin Settings'
    };
    return routeMap[url] || 'Dashboard';
  }

  logout(): void {
    this.authService.logout();
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
} 