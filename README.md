# EspaceAuto - Garage Booking Platform

A full-stack garage booking platform built with **Next.js** (frontend) and **Nest.js** (backend), featuring real-time chat, payment processing, and comprehensive garage management.

## 🚀 Features

- **User Authentication**: JWT-based auth with secure cookie handling
- **Garage Management**: CRUD operations for garages and services
- **Advanced Search**: Filter garages by city, service, and availability
- **Booking System**: Complete reservation flow with conflict checking
- **Payment Processing**: Stripe integration with webhook handling
- **Real-time Chat**: Socket.io powered messaging between users and garages
- **Responsive Design**: Mobile-first UI with Tailwind CSS
- **API Documentation**: Swagger/OpenAPI integration
- **Health Monitoring**: Built-in health checks and monitoring

## 🏗️ Architecture

```
espaceauto/
├── backend/                 # Nest.js API
│   ├── src/
│   │   ├── modules/        # Feature modules
│   │   │   ├── auth/       # Authentication & JWT
│   │   │   ├── users/      # User management
│   │   │   ├── garages/    # Garage operations
│   │   │   ├── services/   # Service management
│   │   │   ├── reservations/ # Booking system
│   │   │   ├── payments/   # Stripe integration
│   │   │   └── chat/       # WebSocket messaging
│   │   └── prisma/         # Database schema
│   └── Dockerfile
├── frontend/               # Next.js application
│   ├── src/
│   │   ├── pages/         # Next.js pages
│   │   ├── components/    # React components
│   │   └── lib/           # API client & utilities
│   └── Dockerfile
├── docker-compose.yml     # Multi-service setup
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Nest.js** - Progressive Node.js framework
- **Prisma** - Modern database ORM
- **PostgreSQL** - Primary database
- **JWT** - Authentication tokens
- **Stripe** - Payment processing
- **Socket.io** - Real-time communication
- **Swagger** - API documentation

### Frontend
- **Next.js 13** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **React Query** - Data fetching & caching
- **Axios** - HTTP client
- **Socket.io Client** - Real-time features

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- Git

### 1. Clone & Setup
```bash
git clone <repository-url>
cd espaceauto

# Copy environment variables
cp env.example .env
# Edit .env with your configuration
```

### 2. Start with Docker
```bash
# Start all services
docker-compose up --build

# Access applications
# Backend API: http://localhost:3000
# Frontend: http://localhost:3001
# API Docs: http://localhost:3000/api
```

### 3. Database Setup
```bash
# Run migrations
cd backend
npm run migrate
npm run prisma:generate
```

## 🔧 Development

### Backend Development
```bash
cd backend
npm install
npm run dev          # Start with hot reload
npm run test         # Run tests
npm run test:cov     # Test coverage
npm run migrate      # Run database migrations
npm run prisma:studio # Open Prisma Studio
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
```

## 📊 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout

### Garages
- `GET /garages` - List garages with search
- `GET /garages/:id` - Get garage details
- `POST /garages` - Create garage (authenticated)
- `PATCH /garages/:id` - Update garage (authenticated)

### Services
- `GET /services` - List all services
- `GET /services/garage/:garageId` - Get garage services
- `POST /services` - Create service (authenticated)

### Reservations
- `GET /reservations` - User reservations
- `POST /reservations` - Create reservation
- `PATCH /reservations/:id/status` - Update status

### Payments
- `POST /payments/create-checkout-session` - Create Stripe session
- `POST /payments/webhook` - Stripe webhook handler

### Chat
- `GET /chat/conversations` - Get user conversations
- `GET /chat/conversations/:userId/messages` - Get messages
- `POST /chat/messages` - Send message
- WebSocket: `/chat` namespace for real-time messaging

## 🔐 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgres://espaceauto:espaceauto@localhost:5432/espaceauto"
JWT_SECRET="your-super-secret-jwt-key"
STRIPE_SECRET_KEY="sk_test_your_stripe_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"
NODE_ENV="development"
PORT=3000
FRONTEND_URL="http://localhost:3001"
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_key"
```

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild and start
docker-compose up --build

# Clean up (remove volumes)
docker-compose down -v
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test              # Unit tests
npm run test:watch        # Watch mode
npm run test:cov          # Coverage report
npm run test:e2e          # End-to-end tests

# Frontend tests
cd frontend
npm run test              # Jest tests
npm run test:watch        # Watch mode
```

## 📈 Monitoring

- **Health Check**: `GET /health`
- **API Documentation**: `GET /api`
- **Database**: Prisma Studio at `http://localhost:5555`

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions including:
- Docker deployment
- Vercel (frontend)
- Render/AWS (backend)
- Database setup
- SSL/HTTPS configuration
- Monitoring setup

## 📝 Database Schema

### Core Models
- **User**: Customer, garage owner, admin roles
- **Garage**: Business information and location
- **Service**: Services offered by garages
- **Reservation**: Booking system with status tracking
- **Payment**: Stripe payment integration
- **Message**: Real-time chat system
- **Review**: Customer feedback system

## 🔒 Security Features

- JWT authentication with httpOnly cookies
- Password hashing with bcrypt
- CORS configuration
- Input validation with class-validator
- SQL injection protection via Prisma
- XSS protection
- Rate limiting ready

## 📱 Frontend Features

- **Responsive Design**: Mobile-first approach
- **Real-time Updates**: Live chat and notifications
- **Search & Filter**: Advanced garage discovery
- **Booking Flow**: Complete reservation process
- **Payment Integration**: Secure Stripe checkout
- **User Dashboard**: Reservation management
- **Chat Interface**: Real-time messaging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the API documentation at `/api`
- Review the deployment guide
- Open an issue on GitHub

---

**Built with ❤️ using Nest.js, Next.js, and modern web technologies.**