# Smart Traffic Admin Panel

A modern, responsive Traffic Management System Admin Panel built with Angular and Material Design for managing real-time vehicle detections, logs, number plate history, signal controls, and traffic analytics.

## 🚀 Features

### 🔐 Authentication
- Secure login system with admin credentials
- Session management with localStorage
- Protected routes with authentication guards

### 📊 Dashboard
- Real-time statistics overview
- Vehicle type breakdown with pie charts
- Hourly traffic flow visualization
- Live detection updates
- System status monitoring

### 🎥 Live Monitor
- Real-time camera feeds
- Live vehicle detection updates
- Camera zone management
- Detection confidence scores

### 📋 Detection Logs
- Searchable and sortable detection records
- Filter by date range, vehicle type, camera zone
- Export functionality
- Image capture integration

### 🚨 Violations Panel
- Traffic violation detection and tracking
- Violation type categorization (speeding, wrong lane, signal jump)
- Review and approval workflow
- Severity level classification

### 🏷️ Number Plate Management
- Complete number plate history
- Search and filter capabilities
- Vehicle tracking by plate number
- CSV export functionality

### 📹 Camera Management
- Camera status monitoring
- IP address and location tracking
- Online/offline status indicators
- Detection count statistics

### 💻 Device Management
- Edge device monitoring (Jetson Nano, Raspberry Pi)
- Real-time system metrics (CPU, memory, temperature)
- Remote device restart capabilities
- Device health monitoring

### ⚙️ Admin Settings
- Camera configuration management
- Detection threshold adjustments
- OCR settings for number plate detection
- User management system
- API key management

## 🛠️ Technology Stack

- **Frontend**: Angular 16, TypeScript
- **UI Framework**: Angular Material, Tailwind CSS
- **Charts**: Chart.js with ng2-charts
- **Icons**: Material Icons, Lucide Icons
- **State Management**: RxJS Observables
- **Routing**: Angular Router with guards
- **Styling**: SCSS with custom design system

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Angular CLI (`npm install -g @angular/cli`)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd traffic-admin-panel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Demo Credentials
- **Username**: `admin`
- **Password**: `admin123`

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── login/              # Login page
│   │   ├── dashboard/          # Main dashboard
│   │   ├── live-monitor/       # Real-time monitoring
│   │   ├── detection-logs/     # Detection history
│   │   ├── violations/         # Violation management
│   │   ├── number-plates/      # Number plate tracking
│   │   ├── cameras/           # Camera management
│   │   ├── devices/           # Device monitoring
│   │   ├── admin-settings/    # System configuration
│   │   ├── sidebar/           # Navigation sidebar
│   │   └── header/            # Top header bar
│   ├── services/
│   │   ├── auth.service.ts    # Authentication logic
│   │   └── traffic.service.ts # Data management
│   ├── guards/
│   │   └── auth.guard.ts      # Route protection
│   └── app.module.ts          # Main module
├── assets/                    # Static assets
└── styles.scss               # Global styles
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)
- **Neutral**: Gray scale (#1e293b to #f8fafc)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- Modern card-based layout
- Rounded corners (12px-16px)
- Soft shadows and hover effects
- Responsive grid system
- Custom scrollbars

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔧 Configuration

### Environment Variables
Create `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api',
  websocketUrl: 'ws://localhost:8000/ws'
};
```

### API Integration
The application is designed to work with a FastAPI backend. Update the `apiUrl` in the traffic service to point to your backend server.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The built files in `dist/traffic-admin-panel/` can be deployed to any static hosting service like:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

## 🔒 Security Features

- Route guards for protected pages
- Session management
- Input validation
- XSS protection
- CSRF protection (when backend is implemented)

## 📊 Data Flow

1. **Authentication**: User logs in → JWT token stored → Route access granted
2. **Real-time Data**: WebSocket connection → Live updates → UI refresh
3. **Historical Data**: HTTP requests → Data caching → Pagination
4. **User Actions**: Form submission → API calls → State updates

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run e2e
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🔮 Future Enhancements

- [ ] Dark mode support
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Mobile app companion
- [ ] AI-powered violation detection
- [ ] Integration with traffic signal APIs
- [ ] Email notification system
- [ ] Advanced reporting features

---

**Built with ❤️ using Angular and Material Design** 