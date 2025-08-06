import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  currentUser: User | null = null;
  isCollapsed = false;

  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Live Monitor', icon: 'videocam', route: '/live-monitor', badge: 3 },
    { label: 'Detection Logs', icon: 'list_alt', route: '/detection-logs' },
    { label: 'Violations', icon: 'warning', route: '/violations', badge: 5 },
    { label: 'Number Plates', icon: 'confirmation_number', route: '/number-plates' },
    { label: 'Cameras', icon: 'camera_alt', route: '/cameras' },
    { label: 'Devices', icon: 'memory', route: '/devices' },
    { label: 'Admin Settings', icon: 'settings', route: '/admin-settings' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  isActiveRoute(route: string): boolean {
    return this.router.url === route;
  }

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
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