# Deployment Guide

## Local Development

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Git

### Quick Start
```bash
# Clone the repository
git clone <repository-url>
cd espaceauto

# Copy environment variables
cp env.example .env
# Edit .env with your configuration

# Start all services
docker-compose up --build

# Access the applications
# Backend API: http://localhost:3000
# Frontend: http://localhost:3001
# Swagger Docs: http://localhost:3000/api
```

### Development Setup
```bash
# Backend development
cd backend
npm install
npm run prisma:generate
npm run migrate
npm run dev

# Frontend development (in another terminal)
cd frontend
npm install
npm run dev
```

## Production Deployment

### Backend Deployment (Nest.js)

#### Option 1: Docker on VPS/Cloud
```bash
# Build and push Docker image
docker build -t espaceauto-backend ./backend
docker tag espaceauto-backend your-registry/espaceauto-backend:latest
docker push your-registry/espaceauto-backend:latest

# Deploy on server
docker run -d \
  --name espaceauto-backend \
  -p 3000:3000 \
  -e DATABASE_URL="postgres://user:pass@host:5432/db" \
  -e JWT_SECRET="your-production-jwt-secret" \
  -e STRIPE_SECRET_KEY="sk_live_your_stripe_key" \
  -e STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret" \
  your-registry/espaceauto-backend:latest
```

#### Option 2: Render.com
1. Connect your GitHub repository
2. Set environment variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
3. Deploy automatically on push

#### Option 3: AWS ECS/Fargate
```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  backend:
    image: your-registry/espaceauto-backend:latest
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - JWT_SECRET=${JWT_SECRET}
      - STRIPE_SECRET_KEY=${STRIPE_SECRET_KEY}
      - STRIPE_WEBHOOK_SECRET=${STRIPE_WEBHOOK_SECRET}
    ports:
      - "3000:3000"
```

### Frontend Deployment (Next.js)

#### Option 1: Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables:
   - `NEXT_PUBLIC_API_URL`: Your backend URL
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key
3. Deploy automatically on push

#### Option 2: Netlify
1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `out`
4. Set environment variables

#### Option 3: Docker
```dockerfile
# frontend/Dockerfile.prod
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/out ./out
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production
EXPOSE 3000
CMD ["npm", "start"]
```

### Database Deployment

#### Option 1: PostgreSQL on VPS
```bash
# Install PostgreSQL
sudo apt update
sudo apt install postgresql postgresql-contrib

# Create database and user
sudo -u postgres psql
CREATE DATABASE espaceauto;
CREATE USER espaceauto WITH PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE espaceauto TO espaceauto;
```

#### Option 2: AWS RDS
1. Create RDS PostgreSQL instance
2. Configure security groups
3. Update `DATABASE_URL` in your application

#### Option 3: Supabase/PlanetScale
1. Create database instance
2. Get connection string
3. Update `DATABASE_URL`

### Environment Variables

#### Backend (.env)
```env
DATABASE_URL="postgres://user:password@host:5432/database"
JWT_SECRET="your-super-secret-jwt-key"
STRIPE_SECRET_KEY="sk_live_your_stripe_secret_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"
NODE_ENV="production"
PORT=3000
FRONTEND_URL="https://your-frontend-domain.com"
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL="https://your-backend-domain.com"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_your_stripe_publishable_key"
```

### SSL/HTTPS Setup

#### Using Let's Encrypt (Nginx)
```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name your-domain.com;
    
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Monitoring and Logs

#### Health Checks
- Backend: `GET /health`
- Frontend: Built-in Next.js health checks

#### Logging
```bash
# View application logs
docker logs espaceauto-backend
docker logs espaceauto-frontend

# Follow logs
docker logs -f espaceauto-backend
```

### Backup Strategy

#### Database Backup
```bash
# Create backup
pg_dump -h localhost -U espaceauto -d espaceauto > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore backup
psql -h localhost -U espaceauto -d espaceauto < backup_file.sql
```

#### Automated Backups
```bash
# Add to crontab
0 2 * * * pg_dump -h localhost -U espaceauto -d espaceauto > /backups/backup_$(date +\%Y\%m\%d_\%H\%M\%S).sql
```

### Scaling Considerations

#### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Multiple backend instances
- Database connection pooling
- Redis for session storage

#### Database Scaling
- Read replicas for read-heavy operations
- Connection pooling (PgBouncer)
- Database indexing optimization

### Security Checklist

- [ ] Use strong JWT secrets
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set up firewall rules
- [ ] Regular security updates
- [ ] Database access restrictions
- [ ] Environment variable security
- [ ] Stripe webhook verification


