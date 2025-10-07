# Customer Payment History Dashboard

A full-stack web application for managing and viewing customer payment history with advanced filtering, sorting, and pagination capabilities.

## 🚀 Features

- **Interactive Payment Table**: Display payment records with filtering, sorting, and pagination
- **Real-time Filtering**: Filter payments by status (All, Paid, Pending, Overdue)
- **Advanced Sorting**: Sort by amount and date with visual indicators
- **Responsive Design**: Built with Material-UI for modern, mobile-friendly interface
- **Summary Statistics**: Real-time totals and counts for each payment status
- **Dockerized Setup**: Complete containerized environment for easy deployment

## 🛠️ Tech Stack

### Backend
- **Framework**: NestJS (Node.js)
- **Database**: MongoDB with Mongoose ODM
- **Language**: TypeScript
- **API**: RESTful endpoints with query parameter support

### Frontend
- **Framework**: React 18
- **UI Library**: Material-UI (MUI)
- **HTTP Client**: Axios
- **Date Handling**: date-fns
- **Styling**: Emotion (CSS-in-JS)

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: MongoDB 6
- **Reverse Proxy**: Nginx (in frontend container)

## 📋 Prerequisites

- Docker Desktop or Docker Engine
- Docker Compose v2.0+
- Git

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd payment-history
   ```

2. **Start the application**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000/api
   - MongoDB: localhost:27017

4. **Seed sample data** (if needed)
   ```bash
   docker-compose exec api node seed/seed.js
   ```

## 📁 Project Structure

```
payment-history/
├── backend/                    # NestJS API server
│   ├── src/
│   │   ├── payments/          # Payment module
│   │   │   ├── payments.controller.ts
│   │   │   ├── payments.service.ts
│   │   │   ├── payments.module.ts
│   │   │   └── schemas/
│   │   │       └── payment.schema.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── seed/
│   │   └── seed.js            # Database seeding script
│   ├── Dockerfile
│   └── package.json
├── frontend/                   # React application
│   ├── src/
│   │   ├── components/
│   │   │   └── PaymentsTable.js
│   │   ├── api.js             # API client configuration
│   │   ├── App.js
│   │   └── index.js
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml          # Multi-container setup
└── README.md
```

## 🔧 API Endpoints

### Payment Management
- `GET /api/customers/:customerId/payments` - Get paginated payment history
  - Query Parameters:
    - `status`: Filter by payment status (paid, pending, overdue)
    - `sortBy`: Sort field (amount, date)
    - `order`: Sort direction (asc, desc)
    - `page`: Page number (default: 1)
    - `limit`: Items per page (default: 10)

- `GET /api/customers/:customerId/payments/summary` - Get payment summary statistics

### Example API Usage
```bash
# Get all payments for customer
curl "http://localhost:4000/api/customers/cust-123/payments"

# Get overdue payments sorted by amount
curl "http://localhost:4000/api/customers/cust-123/payments?status=overdue&sortBy=amount&order=desc"

# Get paginated results
curl "http://localhost:4000/api/customers/cust-123/payments?page=2&limit=5"
```

## 💾 Data Model

```typescript
interface Payment {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  date: string;              // ISO date string
  status: 'paid' | 'pending' | 'overdue';
  invoiceNumber: string;
  daysOverdue?: number;      // Only present for overdue payments
}
```

## 🎨 Frontend Features

### Payment Table
- **Columns**: Invoice Number, Customer Name, Amount, Date, Status, Days Overdue
- **Striped Rows**: Alternating row colors for better readability
- **Hover Effects**: Visual feedback on row interaction
- **Status Indicators**: Color-coded chips (Green: Paid, Orange: Pending, Red: Overdue)

### Filtering & Sorting
- **Status Filter**: Toggle between All, Paid, Pending, and Overdue payments
- **Sortable Columns**: Click headers to sort by Amount or Date
- **Visual Indicators**: Sort direction arrows and active state highlighting
- **Real-time Counts**: Display count for each status filter

### Pagination & Summary
- **Pagination**: 10 items per page with navigation controls
- **Summary Row**: Total amount and record count for current page
- **Status Statistics**: Count of payments by status in filter buttons

## 🔄 Development

### Running in Development Mode

1. **Backend Development**
   ```bash
   cd backend
   npm install
   npm run start:dev
   ```

2. **Frontend Development**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Database Setup**
   ```bash
   # Start MongoDB
   docker run -d -p 27017:27017 --name mongo mongo:6

   # Seed data
   cd backend
   node seed/seed.js
   ```

### Environment Variables

**Backend (.env)**
```
MONGO_URI=mongodb://root:example@localhost:27017/payments?authSource=admin
PORT=4000
```

**Frontend (.env)**
```
REACT_APP_API_BASE=http://localhost:4000/api
```

## 🧪 Testing

### Manual Testing
1. Start the application: `docker-compose up --build`
2. Navigate to http://localhost:3000
3. Test filtering by clicking status buttons
4. Test sorting by clicking column headers
5. Test pagination using navigation controls
6. Verify responsive design on different screen sizes

### API Testing
```bash
# Test API endpoints
curl "http://localhost:4000/api/customers/cust-123/payments"
curl "http://localhost:4000/api/customers/cust-123/payments/summary"
```

## 🐳 Docker Configuration

The application uses a multi-container setup:

- **MongoDB**: Database server with persistent volume
- **API**: NestJS backend with auto-restart on code changes
- **Frontend**: React app served via Nginx

### Container Networking
- All containers communicate via Docker network
- Frontend proxies API requests to backend container
- MongoDB accessible from API container only

## 📊 Performance Considerations

- **Pagination**: Limits data transfer and improves load times
- **Memoized Calculations**: Prevents unnecessary re-computations
- **Efficient Queries**: MongoDB indexes on frequently queried fields
- **Parallel Processing**: Concurrent database queries for data and count
- **Optimized Re-renders**: React hooks with proper dependency arrays

## 🔒 Security Features

- **Input Validation**: Query parameter sanitization
- **CORS Configuration**: Proper cross-origin resource sharing
- **Environment Variables**: Secure configuration management
- **Container Isolation**: Services run in isolated containers

## 📝 License

This project is created as a technical assessment demonstration.

## 🤝 Contributing

This is a demonstration project. For questions or issues, please refer to the code documentation and comments.
