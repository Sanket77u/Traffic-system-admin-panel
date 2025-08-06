import { Component } from '@angular/core';

@Component({
  selector: 'app-cameras',
  template: `
    <div class="cameras-container">
      <app-sidebar>
        <div class="cameras-content">
          <app-header></app-header>
          <div class="cameras-main">
            <mat-card>
              <mat-card-header>
                <mat-card-title>📹 Camera Management</mat-card-title>
                <mat-card-subtitle>Camera status monitoring and configuration</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p>Camera management system - Coming soon!</p>
                <p>Features: Status monitoring, IP tracking, Detection counts</p>
              </mat-card-content>
            </mat-card>
          </div>
        </div>
      </app-sidebar>
    </div>
  `,
  styles: [`
    .cameras-container { height: 100vh; background-color: #f8fafc; }
    .cameras-content { height: 100%; display: flex; flex-direction: column; }
    .cameras-main { flex: 1; padding: 24px; }
  `]
})
export class CamerasComponent {} 