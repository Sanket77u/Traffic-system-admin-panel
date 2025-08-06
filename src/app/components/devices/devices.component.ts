import { Component } from '@angular/core';

@Component({
  selector: 'app-devices',
  template: `
    <div class="devices-container">
      <app-sidebar>
        <div class="devices-content">
          <app-header></app-header>
          <div class="devices-main">
            <mat-card>
              <mat-card-header>
                <mat-card-title>💻 Device Management</mat-card-title>
                <mat-card-subtitle>Edge device monitoring and control</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p>Device management system - Coming soon!</p>
                <p>Features: Jetson/RPi monitoring, System metrics, Remote restart</p>
              </mat-card-content>
            </mat-card>
          </div>
        </div>
      </app-sidebar>
    </div>
  `,
  styles: [`
    .devices-container { height: 100vh; background-color: #f8fafc; }
    .devices-content { height: 100%; display: flex; flex-direction: column; }
    .devices-main { flex: 1; padding: 24px; }
  `]
})
export class DevicesComponent {} 