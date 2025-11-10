# 🚗 The Detailing Mafia - React Frontend

A modern, full-stack car detailing service platform built with React, TypeScript, Vite, and Tailwind CSS.

## 🎯 Project Overview

This is a comprehensive car wash service platform featuring:
- **Customer Portal**: Book services, manage cars, track orders
- **Washer Portal**: Accept requests, generate invoices, manage work
- **AI Chatbot**: Smart assistant with RAG document search
- **Payment Integration**: Stripe payment processing
- **Review System**: Customer feedback and ratings
- **Real-time Chat**: WebSocket-based order communication

## 🛠️ Tech Stack

### Core
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router DOM** - Routing

### Styling
- **Tailwind CSS** - Utility-first CSS
- **Shadcn UI** - Component library
- **Framer Motion** - Animations
- **Lucide React** - Icons

### State & Data
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **JWT Decode** - Token handling

### Advanced Features
- **@react-three/fiber** - 3D graphics
- **@splinetool/react-spline** - 3D scenes
- **next-themes** - Dark mode
- **STOMP.js** - WebSocket chat

## 📦 Installation

### Prerequisites
```bash
Node.js 16+
npm or yarn
Backend services running
```

### Setup
```bash
# Clone repository
cd theDetailingMafiaApp

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_USER_SERVICE_URL=http://localhost:8081
VITE_CAR_SERVICE_URL=http://localhost:8083
VITE_BOOKING_SERVICE_URL=http://localhost:8084
VITE_WASHER_SERVICE_URL=http://localhost:8085
VITE_AI_SERVICE_URL=http://localhost:8088
VITE_PAYMENT_SERVICE_URL=http://localhost:8086
VITE_REVIEW_SERVICE_URL=http://localhost:8092
VITE_MEDIA_SERVICE_URL=http://localhost:8089
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                    # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   └── ...
│   ├── auth/                  # Authentication
│   │   ├── Login.tsx
│   │   └── SignUp.tsx
│   ├── Customer/              # Customer features
│   │   ├── AddCar.tsx
│   │   ├── CarList.tsx
│   │   └── ProfileView.tsx
│   ├── Washer/                # Washer features
│   │   ├── WasherPendingRequest.tsx
│   │   └── GenrateInvoice.tsx
│   ├── Chatbot/               # AI Assistant
│   │   └── Chatbot.tsx
│   ├── Layout/                # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── AnimatedBackground.tsx
│   └── payments/              # Payment components
│       ├── PaymentSuccess.tsx
│       └── PaymentFailed.tsx
├── pages/                     # Route pages
│   ├── HomePage.tsx
│   ├── AboutUs.tsx
│   ├── CustomerDashboard.tsx
│   ├── WasherDashboard.tsx
│   ├── ModernHome.tsx         # New modern landing
│   └── Bookings/
│       ├── CreateBookings.tsx
│       ├── CurrentBooking.tsx
│       └── PastBooking.tsx
├── api/                       # API services
│   ├── axiosInstance.ts
│   ├── BookingService.ts
│   ├── CarService.ts
│   ├── PaymentsApi.ts
│   └── WasherService.ts
├── lib/                       # Utilities
│   └── utils.ts
├── hooks/                     # Custom hooks
│   ├── useSpeechRecording.ts
│   └── useWebSocket.ts
├── assets/                    # Static files
├── styles/                    # CSS files
├── App.tsx                    # Main app component
├── main.tsx                   # Entry point
└── index.css                  # Global styles
```

## 🎨 UI Components

### Shadcn Components (Implemented)
- ✅ Button - Multiple variants and sizes
- ✅ Card - With header, content, footer
- ✅ Badge - Status indicators
- ✅ Tailwind CSS - Fully configured
- ✅ Dark Mode - Theme support ready

### Advanced Components (Ready to Integrate)
See `COMPONENT_INTEGRATION_GUIDE.md` for:
- Spline 3D Scenes
- Spotlight Effects
- Dot Shader Backgrounds
- Animated Text Cycle
- Radial Orbital Timeline
- Expandable Chat
- Liquid Glass Buttons
- Testimonial Cards
- Creative Pricing
- Empty States

## 🚀 Features

### Authentication
- JWT-based authentication
- Role-based access (Customer/Washer/Admin)
- Persistent login with localStorage
- Protected routes

### Customer Features
- Car management (Add, View, Update)
- Service booking (Immediate/Scheduled)
- Order tracking (Current/Past)
- Payment processing
- Review submission
- Profile management

### Washer Features
- Pending request management
- Order acceptance/rejection
- Invoice generation
- Payment tracking
- Work history

### AI Chatbot
- Smart booking assistant
- RAG document search
- Session memory
- Role-based responses
- Voice interaction support

### Payment System
- Stripe integration
- Secure checkout
- Payment status tracking
- Invoice generation
- Payment history

## 📱 Pages & Routes

### Public Routes
```
/                    - Home page
/about               - About us
/login               - Login
/signup              - Signup
```

### Customer Routes
```
/dashboard/customer  - Customer dashboard
/car/add             - Add new car
/car/view            - View cars
/booking/create      - Create booking
/booking/current     - Current bookings
/booking/past        - Past bookings
/payments/pending    - Pending payments
/profile             - Profile page
/profile/view        - View profile
/profile/update      - Update profile
```

### Washer Routes
```
/dashboard/washer    - Washer dashboard
/orders/pending      - Pending requests
/washer/invoice      - Generate invoice
/washer/invoices     - Invoice history
```

### Payment Routes
```
/payment-success     - Payment success page
/payment-failed      - Payment failed page
```

## 🎨 Design System

### Colors
```css
Primary: Purple (#667eea → #764ba2)
Secondary: Gold (#FFD700)
Success: Green (#10B981)
Warning: Orange (#F59E0B)
Error: Red (#EF4444)
```

### Typography
- Font: System fonts (Inter, SF Pro)
- Headings: Bold, large sizes
- Body: Regular, readable sizes

### Components
- Glass morphism: `bg-white/10 backdrop-blur-lg`
- Gradients: Purple to pink
- Shadows: Soft, layered
- Borders: Subtle, rounded

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run test         # Run tests
```

### Code Style
- TypeScript strict mode
- ESLint configuration
- Prettier formatting
- Component-based architecture

### Best Practices
- Use `@/` alias for imports
- Follow shadcn conventions
- Implement error boundaries
- Add loading states
- Handle edge cases

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📦 Build & Deploy

### Production Build
```bash
npm run build
```

### Docker Deployment
```bash
# Build image
docker build -t detailing-mafia-frontend .

# Run container
docker run -p 80:80 detailing-mafia-frontend
```

### Environment-specific Builds
```bash
# Development
npm run build:dev

# Staging
npm run build:staging

# Production
npm run build:prod
```

## 🔐 Security

- JWT token validation
- XSS protection
- CSRF protection
- Secure API calls
- Input sanitization
- Role-based access control

## 🐛 Troubleshooting

### Common Issues

**Port already in use**
```bash
npx kill-port 5173
```

**Module not found**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Tailwind not working**
- Check `tailwind.config.js` exists
- Verify `@tailwind` directives in `index.css`
- Restart dev server

**API connection failed**
- Verify backend services are running
- Check `.env` file configuration
- Inspect network tab for errors

## 📚 Documentation

- [Setup Instructions](./SETUP_INSTRUCTIONS.md)
- [Component Integration Guide](./COMPONENT_INTEGRATION_GUIDE.md)
- [Backend README](../Backend/README.md)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

**Licensed with Nitish Singh**
- Email: thedetailingmafia@mafia.com
- Professional car detailing service platform

## 🙏 Acknowledgments

- Shadcn UI for component library
- Tailwind CSS for styling
- Framer Motion for animations
- React community for support

---

**Built with ❤️ for The Detailing Mafia - Where cars get the royal treatment! 👑**
