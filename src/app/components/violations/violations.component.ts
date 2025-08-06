import { Component } from '@angular/core';

@Component({
  selector: 'app-violations',
  template: `
    <div class="violations-container">
      <app-sidebar>
        <div class="violations-content">
          <app-header></app-header>
          <div class="violations-main">
            <mat-card>
              <mat-card-header>
                <mat-card-title>🚨 Violations Panel</mat-card-title>
                <mat-card-subtitle>Traffic violation detection and management</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p>Violations management system - Coming soon!</p>
                <p>Features: Over-speeding, Wrong lane entry, Signal jump detection</p>
              </mat-card-content>
            </mat-card>
          </div>
        </div>
      </app-sidebar>
    </div>
  `,
  styles: [`
    .violations-container { height: 100vh; background-color: #f8fafc; }
    .violations-content { height: 100%; display: flex; flex-direction: column; }
    .violations-main { flex: 1; padding: 24px; }
  `]
})
export class ViolationsComponent {} 