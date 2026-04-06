# Amity University Student Admin Dashboard

A comprehensive student management system built for Amity University to streamline student administration, mental health monitoring, and dropout risk prediction.
## Live Demo 
  student-admin-dashboard-cyhvxx24p-itz-shikha-hubs-projects.vercel.app
## 🎯 Features

### Core Functionality
- **Student Management**: Add, view, and manage all enrolled students
- **Mental Health Prediction**: Monitor student mental health indicators and track intervention needs
- **Dropout Risk Prediction**: Identify at-risk students and implement preventive strategies
- **Analytics & Reporting**: Generate comprehensive reports with data visualization
- **Dashboard Overview**: Real-time statistics and performance metrics

### Key Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme Support**: Professional Amity University color scheme (Gold & White)
- **Advanced Filtering**: Filter students by course, year, and risk level
- **Data Visualization**: Interactive charts for performance trends and risk distribution
- **User-Friendly Interface**: Intuitive navigation with sidebar menu and top navigation bar

## 📋 Pages & Sections

### Dashboard (`/`)
- Quick statistics cards (Total Students, Dropout Risk, Mental Health Alerts, Active Students)
- Student performance trends chart
- Risk distribution pie chart
- Filterable student data table

### Students (`/students`)
- Complete list of all enrolled students
- Search and filter capabilities
- Quick add student button

### Add Student (`/add-student`)
- Registration form for new students
- Fields: Name, Email, Roll Number, Course, Year, Phone, Address
- Form validation and submission

### Mental Health Prediction (`/mental-health`)
- Student mental health dashboard
- Health trends visualization
- Critical alerts for intervention
- List of students needing support

### Dropout Prediction (`/dropout-prediction`)
- Risk analysis dashboard
- Radar chart for risk visualization
- Risk level breakdown (Low, Medium, High)
- At-risk student management
- Intervention strategies

### Reports (`/reports`)
- Pre-generated report templates
- Custom report builder
- Export functionality
- Analytics overview

### Settings (`/settings`)
- Account management
- Notification preferences
- Security settings
- Appearance and theme options

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or later
- pnpm (recommended) or npm

### Installation

1. Clone or download the project
2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── globals.css             # Global styles and theme colors
│   ├── page.tsx                # Dashboard home page
│   ├── students/
│   │   └── page.tsx            # Students list page
│   ├── add-student/
│   │   └── page.tsx            # Add student form page
│   ├── mental-health/
│   │   └── page.tsx            # Mental health dashboard
│   ├── dropout-prediction/
│   │   └── page.tsx            # Dropout prediction page
│   ├── reports/
│   │   └── page.tsx            # Reports page
│   └── settings/
│       └── page.tsx            # Settings page
│
├── components/
│   ├── dashboard-layout.tsx     # Main layout wrapper
│   ├── sidebar-nav.tsx          # Sidebar navigation component
│   ├── top-nav.tsx              # Top navigation bar
│   ├── stat-card.tsx            # Statistics card component
│   ├── filter-bar.tsx           # Filtering component
│   ├── student-table.tsx        # Student data table
│   ├── performance-chart.tsx    # Performance trends chart
│   └── risk-distribution-chart.tsx  # Risk analysis pie chart
│
├── public/
│   └── amity-logo.png          # Amity University logo
│
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## 🎨 Design & Branding

### Color Scheme
- **Primary**: Gold (#ffc107) - Amity University signature color
- **Secondary**: Dark Blue (#001a4d) - Professional secondary color
- **Background**: White (#ffffff) - Clean, professional look
- **Text**: Dark Charcoal (#1a1a1a) - High readability

### Typography
- Modern, clean font families
- Responsive text sizing
- Semantic HTML for accessibility

## 🛠️ Technology Stack

- **Framework**: Next.js 16+ (React 19+)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Language**: TypeScript
- **Package Manager**: pnpm

## 📊 Sample Data

The dashboard includes sample student data for demonstration purposes:
- Multiple student records with various risk levels
- Sample courses: B.Tech Computer Science, B.Tech Electronics, M.Tech AI, BBA Management
- Years: 1st, 2nd, 3rd, 4th year students

## 🔒 Features

- **Data Validation**: Form validation on student registration
- **Responsive Tables**: Sortable and filterable student data
- **Real-time Analytics**: Live statistics and trend analysis
- **Risk Assessment**: Automatic categorization of students by risk level

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- Desktop (1920px and above)
- Tablet (768px - 1919px)
- Mobile (320px - 767px)

## 🤝 Contributing

This is an Amity University administration tool. For modifications or enhancements, please contact the development team.

## 📝 License

Proprietary software for Amity University

## 📧 Support

For support or issues:
- Email: support@amity.edu
- Dashboard Contact: Available in Settings page

## 🔄 Version History

### v1.0.0 (Initial Release)
- Complete student management system
- Mental health and dropout prediction dashboards
- Comprehensive reporting system
- Full Amity University branding

---

**Built with ❤️ for Amity University | Last Updated: 2026**
