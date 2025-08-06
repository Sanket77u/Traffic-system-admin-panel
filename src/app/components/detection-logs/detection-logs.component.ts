import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { TrafficService, VehicleDetection } from '../../services/traffic.service';

@Component({
  selector: 'app-detection-logs',
  templateUrl: './detection-logs.component.html',
  styleUrls: ['./detection-logs.component.scss']
})
export class DetectionLogsComponent implements OnInit {
  displayedColumns: string[] = ['vehicleType', 'timestamp', 'cameraZone', 'numberPlate', 'confidenceScore', 'actions'];
  dataSource: MatTableDataSource<VehicleDetection>;
  isLoading = true;
  totalDetections = 0;

  // Filter options
  vehicleTypes = ['All', 'car', 'bike', 'truck', 'bus'];
  cameraZones = ['All', 'Camera 1', 'Camera 2', 'Camera 3', 'Camera 4'];
  selectedVehicleType = 'All';
  selectedCameraZone = 'All';
  dateRange!: FormGroup;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private trafficService: TrafficService,
    private fb: FormBuilder
  ) {
    this.dataSource = new MatTableDataSource<VehicleDetection>([]);
    this.dateRange = this.fb.group({
      start: [null],
      end: [null]
    });
  }

  ngOnInit(): void {
    this.loadDetectionLogs();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private loadDetectionLogs(): void {
    this.isLoading = true;
    this.trafficService.getDetections().subscribe(detections => {
      this.dataSource.data = detections;
      this.totalDetections = detections.length;
      this.isLoading = false;
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  onVehicleTypeChange(): void {
    this.applyFilters();
  }

  onCameraZoneChange(): void {
    this.applyFilters();
  }

  onDateRangeChange(): void {
    this.applyFilters();
  }

  private applyFilters(): void {
    let filteredData = this.dataSource.data;

    // Filter by vehicle type
    if (this.selectedVehicleType !== 'All') {
      filteredData = filteredData.filter(detection => 
        detection.vehicleType === this.selectedVehicleType
      );
    }

    // Filter by camera zone
    if (this.selectedCameraZone !== 'All') {
      filteredData = filteredData.filter(detection => 
        detection.cameraZone === this.selectedCameraZone
      );
    }

    // Filter by date range
    const startDate = this.dateRange.get('start')?.value;
    const endDate = this.dateRange.get('end')?.value;
    if (startDate && endDate) {
      filteredData = filteredData.filter(detection => {
        const detectionDate = new Date(detection.timestamp);
        return detectionDate >= startDate && detectionDate <= endDate;
      });
    }

    this.dataSource.data = filteredData;
    this.totalDetections = filteredData.length;
  }

  clearFilters(): void {
    this.selectedVehicleType = 'All';
    this.selectedCameraZone = 'All';
    this.dateRange.reset();
    this.loadDetectionLogs();
  }

  downloadImage(detection: VehicleDetection): void {
    // In a real app, this would download the actual image
    console.log('Downloading image for detection:', detection.id);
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

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  exportToCSV(): void {
    const data = this.dataSource.data;
    const csvContent = this.convertToCSV(data);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `detection-logs-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  private convertToCSV(data: VehicleDetection[]): string {
    const headers = ['Vehicle Type', 'Timestamp', 'Camera Zone', 'Number Plate', 'Confidence Score'];
    const rows = data.map(detection => [
      detection.vehicleType,
      this.formatDate(detection.timestamp),
      detection.cameraZone,
      detection.numberPlate || 'N/A',
      `${(detection.confidenceScore * 100).toFixed(1)}%`
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }
} 