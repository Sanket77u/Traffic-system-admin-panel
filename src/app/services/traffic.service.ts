import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface VehicleDetection {
  id: string;
  vehicleType: 'car' | 'bike' | 'truck' | 'bus';
  timestamp: Date;
  cameraZone: string;
  numberPlate?: string;
  confidenceScore: number;
  imageUrl?: string;
}

export interface Violation {
  id: string;
  type: 'speeding' | 'wrong_lane' | 'signal_jump' | 'red_light';
  vehicleType: string;
  numberPlate?: string;
  timestamp: Date;
  cameraZone: string;
  imageUrl?: string;
  reviewed: boolean;
  severity: 'low' | 'medium' | 'high';
}

export interface Camera {
  id: string;
  name: string;
  ipAddress: string;
  location: string;
  status: 'online' | 'offline' | 'maintenance';
  lastPing: Date;
  totalDetections: number;
}

export interface Device {
  id: string;
  name: string;
  type: 'jetson' | 'raspberry_pi' | 'camera';
  status: 'online' | 'offline';
  temperature: number;
  cpuUsage: number;
  memoryUsage: number;
  lastUpdate: Date;
}

export interface DashboardStats {
  totalVehicles: number;
  vehicleTypes: {
    car: number;
    bike: number;
    truck: number;
    bus: number;
  };
  hourlyFlow: Array<{ hour: number; count: number }>;
  violations: number;
  camerasOnline: number;
  totalCameras: number;
}

@Injectable({
  providedIn: 'root'
})
export class TrafficService {
  private apiUrl = 'http://localhost:8000/api'; // FastAPI backend URL

  // Mock data for demonstration
  private mockDetections: VehicleDetection[] = [
    {
      id: '1',
      vehicleType: 'car',
      timestamp: new Date(),
      cameraZone: 'Camera 1',
      numberPlate: 'ABC123',
      confidenceScore: 0.95,
      imageUrl: 'assets/images/car1.jpg'
    },
    {
      id: '2',
      vehicleType: 'bike',
      timestamp: new Date(Date.now() - 300000),
      cameraZone: 'Camera 2',
      confidenceScore: 0.88
    },
    {
      id: '3',
      vehicleType: 'truck',
      timestamp: new Date(Date.now() - 600000),
      cameraZone: 'Camera 1',
      numberPlate: 'XYZ789',
      confidenceScore: 0.92
    }
  ];

  private mockViolations: Violation[] = [
    {
      id: '1',
      type: 'speeding',
      vehicleType: 'car',
      numberPlate: 'ABC123',
      timestamp: new Date(),
      cameraZone: 'Camera 1',
      reviewed: false,
      severity: 'high'
    },
    {
      id: '2',
      type: 'signal_jump',
      vehicleType: 'bike',
      timestamp: new Date(Date.now() - 1800000),
      cameraZone: 'Camera 3',
      reviewed: true,
      severity: 'medium'
    }
  ];

  private mockCameras: Camera[] = [
    {
      id: '1',
      name: 'Camera 1',
      ipAddress: '192.168.1.100',
      location: 'Main Intersection',
      status: 'online',
      lastPing: new Date(),
      totalDetections: 1250
    },
    {
      id: '2',
      name: 'Camera 2',
      ipAddress: '192.168.1.101',
      location: 'Highway Exit',
      status: 'online',
      lastPing: new Date(Date.now() - 30000),
      totalDetections: 890
    },
    {
      id: '3',
      name: 'Camera 3',
      ipAddress: '192.168.1.102',
      location: 'School Zone',
      status: 'offline',
      lastPing: new Date(Date.now() - 300000),
      totalDetections: 567
    }
  ];

  private mockDevices: Device[] = [
    {
      id: '1',
      name: 'Jetson Nano 1',
      type: 'jetson',
      status: 'online',
      temperature: 45,
      cpuUsage: 65,
      memoryUsage: 78,
      lastUpdate: new Date()
    },
    {
      id: '2',
      name: 'Raspberry Pi 1',
      type: 'raspberry_pi',
      status: 'online',
      temperature: 38,
      cpuUsage: 45,
      memoryUsage: 62,
      lastUpdate: new Date()
    }
  ];

  constructor(private http: HttpClient) {}

  // Dashboard Statistics
  getDashboardStats(): Observable<DashboardStats> {
    const stats: DashboardStats = {
      totalVehicles: 720,
      vehicleTypes: {
        car: 400,
        bike: 200,
        truck: 90,
        bus: 30
      },
      hourlyFlow: [
        { hour: 0, count: 15 }, { hour: 1, count: 8 }, { hour: 2, count: 5 },
        { hour: 3, count: 3 }, { hour: 4, count: 7 }, { hour: 5, count: 25 },
        { hour: 6, count: 45 }, { hour: 7, count: 78 }, { hour: 8, count: 95 },
        { hour: 9, count: 67 }, { hour: 10, count: 52 }, { hour: 11, count: 48 },
        { hour: 12, count: 89 }, { hour: 13, count: 76 }, { hour: 14, count: 82 },
        { hour: 15, count: 91 }, { hour: 16, count: 105 }, { hour: 17, count: 118 },
        { hour: 18, count: 95 }, { hour: 19, count: 78 }, { hour: 20, count: 65 },
        { hour: 21, count: 52 }, { hour: 22, count: 38 }, { hour: 23, count: 25 }
      ],
      violations: 12,
      camerasOnline: 2,
      totalCameras: 3
    };

    return of(stats).pipe(delay(500));
  }

  // Vehicle Detections
  getDetections(): Observable<VehicleDetection[]> {
    return of(this.mockDetections).pipe(delay(300));
  }

  getDetectionsByDateRange(startDate: Date, endDate: Date): Observable<VehicleDetection[]> {
    const filtered = this.mockDetections.filter(detection => 
      detection.timestamp >= startDate && detection.timestamp <= endDate
    );
    return of(filtered).pipe(delay(300));
  }

  // Violations
  getViolations(): Observable<Violation[]> {
    return of(this.mockViolations).pipe(delay(300));
  }

  markViolationReviewed(violationId: string): Observable<boolean> {
    const violation = this.mockViolations.find(v => v.id === violationId);
    if (violation) {
      violation.reviewed = true;
    }
    return of(true).pipe(delay(200));
  }

  // Number Plates
  getNumberPlates(): Observable<string[]> {
    const plates = this.mockDetections
      .filter(d => d.numberPlate)
      .map(d => d.numberPlate!)
      .filter((plate, index, arr) => arr.indexOf(plate) === index);
    return of(plates).pipe(delay(300));
  }

  getDetectionsByPlate(plate: string): Observable<VehicleDetection[]> {
    const filtered = this.mockDetections.filter(d => d.numberPlate === plate);
    return of(filtered).pipe(delay(300));
  }

  // Cameras
  getCameras(): Observable<Camera[]> {
    return of(this.mockCameras).pipe(delay(300));
  }

  updateCameraStatus(cameraId: string, status: 'online' | 'offline' | 'maintenance'): Observable<boolean> {
    const camera = this.mockCameras.find(c => c.id === cameraId);
    if (camera) {
      camera.status = status;
      camera.lastPing = new Date();
    }
    return of(true).pipe(delay(200));
  }

  // Devices
  getDevices(): Observable<Device[]> {
    return of(this.mockDevices).pipe(delay(300));
  }

  restartDevice(deviceId: string): Observable<boolean> {
    const device = this.mockDevices.find(d => d.id === deviceId);
    if (device) {
      device.status = 'offline';
      setTimeout(() => {
        device.status = 'online';
        device.lastUpdate = new Date();
      }, 5000);
    }
    return of(true).pipe(delay(1000));
  }

  // Live Data (WebSocket simulation)
  getLiveDetections(): Observable<VehicleDetection> {
    return new Observable(observer => {
      const interval = setInterval(() => {
        const newDetection: VehicleDetection = {
          id: Date.now().toString(),
          vehicleType: ['car', 'bike', 'truck', 'bus'][Math.floor(Math.random() * 4)] as any,
          timestamp: new Date(),
          cameraZone: `Camera ${Math.floor(Math.random() * 4) + 1}`,
          confidenceScore: 0.8 + Math.random() * 0.2
        };
        observer.next(newDetection);
      }, 3000);

      return () => clearInterval(interval);
    });
  }
} 