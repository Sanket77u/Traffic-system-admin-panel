import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Camera, TrafficService, VehicleDetection } from '../../services/traffic.service';

@Component({
  selector: 'app-live-monitor',
  templateUrl: './live-monitor.component.html',
  styleUrls: ['./live-monitor.component.scss']
})
export class LiveMonitorComponent implements OnInit, OnDestroy {
  cameras: Camera[] = [];
  selectedCamera: any = null;
  liveDetections: VehicleDetection[] = [];
  isLoading = true;
  currentTime = new Date();
  private liveSubscription: Subscription | null = null;

  // Mock camera feeds (in real app, these would be actual video streams)
  cameraFeeds: any[] = [
    {
      id: '1',
      name: 'Camera 1',
      location: 'Main Intersection',
      status: 'online',
      feedUrl: 'assets/images/camera1-feed.jpg',
      detections: 0
    },
    {
      id: '2',
      name: 'Camera 2',
      location: 'Highway Exit',
      status: 'online',
      feedUrl: 'assets/images/camera2-feed.jpg',
      detections: 0
    },
    {
      id: '3',
      name: 'Camera 3',
      location: 'School Zone',
      status: 'offline',
      feedUrl: 'assets/images/camera3-feed.jpg',
      detections: 0
    },
    {
      id: '4',
      name: 'Camera 4',
      location: 'Shopping District',
      status: 'online',
      feedUrl: 'assets/images/camera4-feed.jpg',
      detections: 0
    }
  ];

  constructor(private trafficService: TrafficService) {}

  ngOnInit(): void {
    this.loadCameras();
    this.startLiveUpdates();
    this.selectedCamera = this.cameraFeeds[0];
    
    // Update current time every second
    setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.liveSubscription) {
      this.liveSubscription.unsubscribe();
    }
  }

  private loadCameras(): void {
    this.trafficService.getCameras().subscribe(cameras => {
      this.cameras = cameras;
      this.isLoading = false;
    });
  }

  private startLiveUpdates(): void {
    this.liveSubscription = this.trafficService.getLiveDetections().subscribe(detection => {
      this.liveDetections.unshift(detection);
      if (this.liveDetections.length > 10) {
        this.liveDetections.pop();
      }

      // Update detection count for the corresponding camera
      const cameraFeed = this.cameraFeeds.find(feed => feed.name === detection.cameraZone);
      if (cameraFeed) {
        cameraFeed.detections++;
      }
    });
  }

  selectCamera(camera: any): void {
    this.selectedCamera = camera;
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

  getDetectionsForCamera(cameraName: string): VehicleDetection[] {
    return this.liveDetections.filter(detection => detection.cameraZone === cameraName);
  }
} 