# TVMaze Monorepo

A full-stack TypeScript application with React + Vite frontend and NestJS backend.

## 🚀 Project Structure

```
tvmaze/
├── frontend/          # React + TypeScript + Vite application
├── backend/           # NestJS + TypeScript API
├── package.json       # Root monorepo configuration
└── README.md         # This file
```

## 🛠️ Tech Stack

### Frontend

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Axios** - HTTP client

### Backend

- **NestJS** - Node.js framework
- **TypeScript** - Type safety
- **Swagger** - API documentation
- **Class Validator** - Validation decorators

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd tvmaze
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

## 🚀 Development

### Start both frontend and backend

```bash
npm run dev
```

### Start only frontend

```bash
npm run dev:frontend
```

### Start only backend

```bash
npm run dev:backend
```

## 🏗️ Build

### Build both applications

```bash
npm run build
```

### Build only frontend

```bash
npm run build:frontend
```

### Build only backend

```bash
npm run build:backend
```

## 🧪 Testing

### Run all tests

```bash
npm run test
```

### Run frontend tests

```bash
npm run test:frontend
```

### Run backend tests

```bash
npm run test:backend
```

## 🌐 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api

## 📁 Project Structure Details

### Frontend (`/frontend`)

```
frontend/
├── src/
│   ├── components/     # React components
│   ├── pages/         # Page components
│   ├── services/      # API services
│   ├── types/         # TypeScript type definitions
│   ├── utils/         # Utility functions
│   ├── App.tsx        # Main App component
│   └── main.tsx       # Entry point
├── public/            # Static assets
├── index.html         # HTML template
├── package.json       # Frontend dependencies
├── tsconfig.json      # TypeScript configuration
└── vite.config.ts     # Vite configuration
```

### Backend (`/backend`)

```
backend/
├── src/
│   ├── controllers/   # Route controllers
│   ├── services/      # Business logic
│   ├── dto/          # Data Transfer Objects
│   ├── entities/     # Database entities
│   ├── modules/      # Feature modules
│   ├── app.controller.ts
│   ├── app.service.ts
│   ├── app.module.ts
│   └── main.ts       # Application entry point
├── test/             # Test files
├── package.json      # Backend dependencies
├── tsconfig.json     # TypeScript configuration
└── nest-cli.json     # NestJS CLI configuration
```

## 🔧 Configuration

### Environment Variables

Create `.env` files in both frontend and backend directories:

**Backend (.env)**

```env
PORT=3000
NODE_ENV=development
```

**Frontend (.env)**

```env
VITE_API_URL=http://localhost:3000
```

## 📚 API Documentation

The backend includes Swagger documentation. Once the backend is running, visit:

- http://localhost:3000/api

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
