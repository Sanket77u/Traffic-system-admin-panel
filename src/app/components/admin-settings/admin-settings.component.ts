import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-settings',
  template: `
    <div class="admin-settings-container">
      <app-sidebar>
        <div class="admin-settings-content">
          <app-header></app-header>
          <div class="admin-settings-main">
            <mat-card>
              <mat-card-header>
                <mat-card-title>⚙️ Admin Settings</mat-card-title>
                <mat-card-subtitle>System configuration and user management</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p>Admin settings system - Coming soon!</p>
                <p>Features: Camera config, Detection thresholds, User management, API keys</p>
              </mat-card-content>
            </mat-card>
          </div>
        </div>
      </app-sidebar>
    </div>
  `,
  styles: [`
    .admin-settings-container { height: 100vh; background-color: #f8fafc; }
    .admin-settings-content { height: 100%; display: flex; flex-direction: column; }
    .admin-settings-main { flex: 1; padding: 24px; }
  `]
})
export class AdminSettingsComponent {} 