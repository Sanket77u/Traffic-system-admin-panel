import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { DashboardStats, TrafficService, VehicleDetection } from '../../services/traffic.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {
  stats: DashboardStats | null = null;
  isLoading = true;
  liveDetections: VehicleDetection[] = [];
  private liveSubscription: Subscription | null = null;

  // Chart configurations
  pieChartData = {
    labels: ['Cars', 'Bikes', 'Trucks', 'Buses'],
    datasets: [{
      data: [0, 0, 0, 0],
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#ef4444'
      ],
      borderWidth: 0
    }]
  };

  lineChartData = {
    labels: Array.from({length: 24}, (_, i) => `${i}:00`),
    datasets: [{
      label: 'Vehicle Count',
      data: Array(24).fill(0),
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4
    }]
  };

  chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  constructor(private trafficService: TrafficService) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.startLiveUpdates();
  }

  ngOnDestroy(): void {
    if (this.liveSubscription) {
      this.liveSubscription.unsubscribe();
    }
  }

  private loadDashboardData(): void {
    this.trafficService.getDashboardStats().subscribe(stats => {
      this.stats = stats;
      this.updateCharts(stats);
      this.isLoading = false;
    });
  }

  private updateCharts(stats: DashboardStats): void {
    // Update pie chart
    this.pieChartData.datasets[0].data = [
      stats.vehicleTypes.car,
      stats.vehicleTypes.bike,
      stats.vehicleTypes.truck,
      stats.vehicleTypes.bus
    ];

    // Update line chart
    this.lineChartData.datasets[0].data = stats.hourlyFlow.map(item => item.count);
  }

  private startLiveUpdates(): void {
    this.liveSubscription = this.trafficService.getLiveDetections().subscribe(detection => {
      this.liveDetections.unshift(detection);
      if (this.liveDetections.length > 5) {
        this.liveDetections.pop();
      }
    });
  }

  getVehicleIcon(type: string): string {
    const icons: { [key: string]: string } = {
      car: 'directions_car',
      bike: 'motorcycle',
      truck: 'local_shipping',
      bus: 'directions_bus'
    };
    return icons[type] || 'directions_car';
  }

  getVehicleColor(type: string): string {
    const colors: { [key: string]: string } = {
      car: '#3b82f6',
      bike: '#10b981',
      truck: '#f59e0b',
      bus: '#ef4444'
    };
    return colors[type] || '#3b82f6';
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      online: '#10b981',
      offline: '#ef4444',
      maintenance: '#f59e0b'
    };
    return colors[status] || '#64748b';
  }

  formatTime(date: Date): string {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }
} 