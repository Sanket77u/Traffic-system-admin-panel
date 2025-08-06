import { Routes } from '@angular/router';
import { AdminSettingsComponent } from './components/admin-settings/admin-settings.component';
import { CamerasComponent } from './components/cameras/cameras.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DetectionLogsComponent } from './components/detection-logs/detection-logs.component';
import { DevicesComponent } from './components/devices/devices.component';
import { LiveMonitorComponent } from './components/live-monitor/live-monitor.component';
import { LoginComponent } from './components/login/login.component';
import { NumberPlatesComponent } from './components/number-plates/number-plates.component';
import { ViolationsComponent } from './components/violations/violations.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'live-monitor',
    component: LiveMonitorComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'detection-logs',
    component: DetectionLogsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'violations',
    component: ViolationsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'number-plates',
    component: NumberPlatesComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'cameras',
    component: CamerasComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'devices',
    component: DevicesComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'admin-settings',
    component: AdminSettingsComponent,
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/login' }
];
