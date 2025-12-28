# IPO Central - Upcoming IPO Webpage

A modern, responsive frontend application for displaying upcoming IPO listings with comprehensive details and user-friendly interface.

## 🚀 Features

### Core Functionality
- **IPO Listings**: Display upcoming, open, and closed IPOs with detailed information
- **Search & Filter**: Real-time search by company name/sector with advanced filtering options
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Featured IPOs**: Highlighted premium IPO listings with ratings
- **Detailed View**: Comprehensive IPO information in modal popup
- **Multiple View Modes**: Grid and list view options

### IPO Information Displayed
- Company name, sector, and logo
- Open/close/listing dates
- Price band and lot size
- Issue size and minimum investment
- Grey Market Premium (GMP)
- Subscription ratio (for open IPOs)
- Lead managers and registrar details
- Company ratings and descriptions
- RHP document links

### UI/UX Features
- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Status Indicators**: Color-coded status badges for different IPO phases
- **Interactive Elements**: Hover effects, smooth transitions, and micro-interactions
- **Accessibility**: Proper semantic HTML, ARIA labels, and keyboard navigation
- **Performance**: Optimized images and efficient rendering

## 🛠️ Technology Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Build Tool**: Vite for fast development and building
- **Code Quality**: ESLint + Prettier for code formatting

## 📁 Project Structure

```
src/
├── components/
│   ├── IPOListing.tsx          # Main IPO listing component
│   ├── LoginForm.tsx           # Admin login (legacy)
│   └── AdminDashboard.tsx      # Admin panel (legacy)
├── data/
│   └── ipos.json              # Static IPO data
├── types/
│   └── ipo.ts                 # TypeScript interfaces
├── utils/
│   └── constants.ts           # Application constants
├── App.tsx                    # Main application component
├── main.tsx                   # Application entry point
└── index.css                  # Global styles
```

## 🎨 Design Features

### Responsive Breakpoints
- **Mobile**: < 768px - Single column layout with stacked elements
- **Tablet**: 768px - 1024px - Two column grid with optimized spacing
- **Desktop**: > 1024px - Three column grid with full feature set

### Color Scheme
- **Primary**: Blue gradient (#3B82F6 to #8B5CF6)
- **Status Colors**: 
  - Upcoming: Blue (#3B82F6)
  - Open: Green (#10B981)
  - Closing Soon: Orange (#F59E0B)
  - Closed: Gray (#6B7280)
  - Listed: Purple (#8B5CF6)

### Typography
- **Headings**: Bold, hierarchical sizing
- **Body Text**: Readable font sizes with proper line spacing
- **Labels**: Consistent styling for data labels

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd ipo-central

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development
```bash
# Start development server
npm run dev

# Run linting
npm run lint

# Build production bundle
npm run build

# Preview production build
npm run preview
```

## 📱 Mobile Responsiveness

The application is fully responsive with:
- **Adaptive Layouts**: Components automatically adjust to screen size
- **Touch-Friendly**: Optimized button sizes and touch targets
- **Mobile Navigation**: Simplified navigation for smaller screens
- **Readable Text**: Appropriate font sizes across all devices

## 🎯 Key Components

### IPOListing Component
- Main component handling all IPO display logic
- Integrated search, filtering, and sorting functionality
- Responsive grid/list view switching
- Modal popup for detailed IPO information

### Features Implemented
- ✅ Search functionality
- ✅ Sector and status filtering
- ✅ Grid/List view toggle
- ✅ Featured IPO section
- ✅ Detailed IPO modal
- ✅ Responsive design
- ✅ Status indicators
- ✅ Rating system
- ✅ GMP display
- ✅ Professional styling

## 🔧 Configuration

### Environment Variables
Create a `.env` file for environment-specific configurations:
```env
VITE_API_BASE_URL=https://api.example.com
VITE_APP_NAME=IPO Central
```

### Customization
- **Colors**: Modify Tailwind config for custom color schemes
- **Data**: Update `src/data/ipos.json` for different IPO listings
- **Branding**: Replace logo and update company information

## 📊 Data Structure

IPO data follows this structure:
```typescript
interface IPO {
  id: string;
  companyName: string;
  sector: string;
  openDate: string;
  closeDate: string;
  listingDate: string;
  priceRange: { min: number; max: number };
  lotSize: number;
  issueSize: string;
  description: string;
  logo: string;
  status: 'upcoming' | 'open' | 'closing-soon' | 'closed' | 'listed';
  subscriptionRatio?: number;
  gmp?: number;
  leadManagers: string[];
  registrar: string;
  rhpLink: string;
  minInvestment: number;
  rating?: number;
  featured?: boolean;
}
```

## 🚀 Deployment

The application is deployment-ready and can be deployed to:
- **Netlify**: Automatic deployment from Git
- **Vercel**: Zero-config deployment
- **GitHub Pages**: Static site hosting
- **AWS S3**: Static website hosting

### Build Command
```bash
npm run build
```

### Output Directory
```
dist/
```

## 📈 Performance Optimizations

- **Image Optimization**: Compressed images with proper sizing
- **Code Splitting**: Efficient bundle splitting for faster loading
- **Lazy Loading**: Components loaded on demand
- **Caching**: Proper cache headers for static assets

## 🎨 Design System

### Spacing
- Consistent 8px grid system
- Proper padding and margins
- Balanced white space

### Components
- Reusable UI components
- Consistent styling patterns
- Modular architecture

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance

## 📝 Future Enhancements

- [ ] Dark/Light theme toggle
- [ ] Advanced filtering options
- [ ] IPO comparison feature
- [ ] Real-time data integration
- [ ] User authentication
- [ ] Watchlist functionality
- [ ] Push notifications
- [ ] Advanced analytics

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Design inspiration from modern fintech applications
- Icons provided by Lucide React
- Images from Pexels for demo purposes
- Tailwind CSS for styling framework