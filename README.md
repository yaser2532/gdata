# Adaptive Tit-for-Tat Data Cleaning (ATTF) Platform

An intelligent AutoML pipeline builder that treats data preprocessing techniques as competitive agents that earn or lose reputation based on their impact on model performance.

## Overview

This project implements the Adaptive Tit-for-Tat Data Cleaning (ATTF) framework as a web application with:
- Secure user authentication and authorization (JWT/OAuth2)
- Dataset upload and validation
- Dataset fingerprinting for similarity detection
- Predefined pipeline generation based on technique reputation
- Parallel evaluation of preprocessing pipelines
- Reputation system that rewards/punishes techniques based on performance
- Experiment tracking and versioning
- Comprehensive audit logging
- Modern React/Next.js frontend with Tailwind CSS
- FastAPI backend with PostgreSQL database

## Architecture

The system follows a microservices architecture with:
- **Frontend**: React 18 with Next.js 13, TypeScript, Tailwind CSS
- **Backend**: Python 3.10+ with FastAPI
- **Database**: PostgreSQL for structured data, Redis for caching
- **Message Queue**: RabbitMQ for task distribution
- **Worker Pool**: Ray or Spark for distributed pipeline evaluation
- **Storage**: Object storage (S3/MinIO) for datasets
- **Monitoring**: Prometheus + Grafana for metrics, ELK stack for logs

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for frontend development)
- Python 3.10+ (for backend development)

### Development Setup

1. Clone the repository
2. Copy `.env.example` to `.env` and configure environment variables
3. Start the development stack:
   ```bash
   docker-compose up
   ```
4. The frontend will be available at http://localhost:3000
5. The backend API will be available at http://localhost:8000
6. API documentation at http://localhost:8000/docs

### Features Implemented in Phase 1

- User registration with email verification
- Secure login/logout with JWT tokens
- Password hashing using bcrypt
- Role-based access control (Admin, Data Scientist, Viewer)
- Session management with refresh tokens
- Protected API routes
- Responsive login and registration pages

## License

MIT License

## Contact

For questions or support, please open an issue on the GitHub repository.