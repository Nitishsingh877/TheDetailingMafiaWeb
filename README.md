# 🚗 The Detailing Mafia - Premium Car Wash Service

A modern, full-stack car detailing service platform with AI-powered chatbot assistance and professional glass morphism design.

## ✨ Features

### 🎯 Core Functionality
- **User Authentication** - JWT-based secure login/signup
- **Role-Based Access** - Customer, Washer, and Admin dashboards
- **Car Management** - Add, view, and manage customer vehicles
- **Booking System** - Schedule immediate or future car washes
- **Payment Integration** - Secure payment processing
- **Review System** - Rate and review completed services
- **Invoice Generation** - Automated billing for washers

### 🤖 AI-Powered Chatbot
- **Smart Assistant** - Book services, manage orders with JWT authentication
- **RAG Document Search** - Query uploaded PDF documents
- **Simple AI** - General car detailing questions
- **Session Memory** - Conversation history for better context
- **Role-Based Responses** - Tailored assistance for customers/washers

### 🎨 Modern UI/UX
- **Glass Morphism Design** - Professional semi-transparent cards
- **Animated Backgrounds** - Dynamic floating elements and gradients
- **Responsive Design** - Mobile-first approach
- **Modal Interactions** - Profile and settings in overlay modals
- **Mafia Theme** - Gold and dark color scheme throughout

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Framer Motion** for animations
- **Lucide React** for icons
- **Axios** for API calls
- **React Toastify** for notifications
- **React Router** for navigation

### Backend Integration
- **Spring Boot** REST APIs
- **JWT Authentication**
- **PostgreSQL** with vector embeddings
- **Google Vertex AI** for chatbot
- **Microservices Architecture**

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Backend services running (User, Car, Booking, Washer, AI services)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd theDetailingMafiaApp
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
Create `.env` file:
```env
REACT_APP_API_BASE_URL=http://localhost:8080
REACT_APP_USER_SERVICE_URL=http://localhost:8081
REACT_APP_CAR_SERVICE_URL=http://localhost:8082
REACT_APP_BOOKING_SERVICE_URL=http://localhost:8083
REACT_APP_WASHER_SERVICE_URL=http://localhost:8085
REACT_APP_AI_SERVICE_URL=http://localhost:8086
```

4. **Start development server**
```bash
npm start
```

## 📱 User Roles & Features

### 👤 Customer Dashboard
- View and manage registered cars
- Book immediate or scheduled washes
- Track current and past bookings
- Rate and review completed services
- Make payments for services

### 🔧 Washer Dashboard
- View pending wash requests
- Accept/decline booking requests
- Mark orders as completed
- Generate invoices for completed work
- Track earnings and payment history

### 🤖 AI Assistant Features
- **For Customers**: Book washes, check bookings, manage cars
- **For Washers**: View requests, manage orders, track work
- **Document Search**: Query uploaded service manuals/guides
- **General AI**: Answer car detailing questions

## 🎨 Design System

### Color Palette
- **Primary**: Purple gradient (#667eea → #764ba2)
- **Secondary**: Gold (#FFD700)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Error**: Red (#EF4444)

### Components
- **Glass Cards**: Semi-transparent with backdrop blur
- **Animated Backgrounds**: Floating shapes and gradients
- **Modal System**: Overlay interactions for profile/settings
- **Responsive Grid**: Mobile-first layout system

## 📂 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── auth/            # Login, signup components
│   ├── Chatbot/         # AI assistant with mode toggle
│   ├── Customer/        # Customer-specific components
│   ├── Layout/          # Navigation, footer, backgrounds
│   ├── Modals/          # Profile and settings modals
│   ├── payments/        # Payment success/failed pages
│   ├── Review/          # Rating and review system
│   └── Washer/          # Washer-specific components
├── pages/               # Main page components
├── styles/              # CSS files with glass morphism
├── api/                 # Axios instances and API calls
└── assets/              # Images and static files
```

## 🔧 Key Features Implementation

### Authentication Flow
- JWT token storage in localStorage
- Role-based routing and UI rendering
- Automatic token validation and refresh

### Chatbot Modes
- **Smart Mode**: Full service integration with tools
- **RAG Mode**: Document search with file upload
- **Simple Mode**: Basic AI responses (default for guests)

### Glass Morphism Design
- `backdrop-filter: blur(10px)` for modern glass effect
- `rgba(255, 255, 255, 0.95)` semi-transparent backgrounds
- Consistent styling across all authenticated pages

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Adaptive layouts for medium screens
- **Desktop Enhanced**: Full feature set on large screens
- **Touch Friendly**: Large tap targets and smooth interactions

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Set production API URLs in deployment environment

## 👨‍💻 Developer

**Licensed with Nitish Singh**
- Email: thedetailingmafia@mafia.com
- Professional car detailing service platform

## 📄 License

This project is licensed under MIT License - see the LICENSE file for details.

---

*Built with ❤️ for The Detailing Mafia - Where cars get the royal treatment they deserve! 👑*