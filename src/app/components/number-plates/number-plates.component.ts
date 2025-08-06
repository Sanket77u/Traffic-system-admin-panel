import { Component } from '@angular/core';

@Component({
  selector: 'app-number-plates',
  template: `
    <div class="number-plates-container">
      <app-sidebar>
        <div class="number-plates-content">
          <app-header></app-header>
          <div class="number-plates-main">
            <mat-card>
              <mat-card-header>
                <mat-card-title>🏷️ Number Plate Management</mat-card-title>
                <mat-card-subtitle>Complete number plate history and tracking</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p>Number plate management system - Coming soon!</p>
                <p>Features: Plate history, Search & filter, CSV export</p>
              </mat-card-content>
            </mat-card>
          </div>
        </div>
      </app-sidebar>
    </div>
  `,
  styles: [`
    .number-plates-container { height: 100vh; background-color: #f8fafc; }
    .number-plates-content { height: 100%; display: flex; flex-direction: column; }
    .number-plates-main { flex: 1; padding: 24px; }
  `]
})
export class NumberPlatesComponent {} 