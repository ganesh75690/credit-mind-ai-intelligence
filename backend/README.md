# CreditMind AI Backend API

## Overview

This is the backend API for the CreditMind AI Credit Officer Application. It provides a comprehensive REST API for managing loan applications, document processing, AI analysis, and user authentication.

## Features

- **Authentication System**: JWT-based authentication with OTP verification
- **Credit Officer Operations**: Case management, document upload, AI processing
- **Application Manager Operations**: Application oversight, team management, reporting
- **AI Integration**: Document analysis, risk assessment, credit scoring, explainable AI
- **Dashboard Analytics**: Performance metrics, trends, and insights
- **Document Management**: File upload, processing, and tracking
- **Activity Logging**: Comprehensive audit trail

## Tech Stack

- **Node.js** with Express.js
- **SQLite** database
- **JWT** for authentication
- **Multer** for file uploads
- **bcryptjs** for password hashing

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create uploads directory:
```bash
mkdir -p uploads/documents
```

3. Copy environment file:
```bash
cp .env.example .env
```

4. Update environment variables in `.env` file.

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication

#### POST /api/auth/login
Login with email and password. Returns OTP for verification.

**Request Body:**
```json
{
  "email": "john.doe@creditmind.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "userId": 1,
  "otp": "123456" // Only in development
}
```

#### POST /api/auth/verify-otp
Verify OTP and get JWT token.

**Request Body:**
```json
{
  "email": "john.doe@creditmind.com",
  "otp": "123456",
  "userId": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "Authentication successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john.doe@creditmind.com",
    "role": "credit_officer",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

### Credit Officer Routes

#### GET /api/credit-officer/cases
Get all cases assigned to the credit officer.

**Query Parameters:**
- `status`: Filter by status (pending, under_review, approved, rejected)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `search`: Search by applicant name or application number

**Headers:**
- `Authorization: Bearer <JWT_TOKEN>`

**Response:**
```json
{
  "success": true,
  "cases": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

#### GET /api/credit-officer/cases/:caseId
Get detailed information about a specific case.

#### POST /api/credit-officer/cases/:caseId/documents
Upload documents for a case.

**Request:** `multipart/form-data`
- `documents`: Files (max 5 files, 10MB each)
- `documentType`: Type of documents

#### PATCH /api/credit-officer/cases/:caseId/status
Update case status.

**Request Body:**
```json
{
  "status": "under_review"
}
```

#### GET /api/credit-officer/statistics
Get case statistics for the credit officer.

### AI Routes

#### POST /api/ai/process/:caseId
Trigger AI processing for a case.

**Request Body:**
```json
{
  "analysisTypes": ["document_analysis", "risk_assessment", "credit_scoring"]
}
```

#### GET /api/ai/analysis/:caseId
Get AI analysis results for a case.

#### GET /api/ai/explainable/:caseId/:analysisId
Get explainable AI details for a specific analysis.

#### GET /api/ai/intelligence/:caseId
Get credit intelligence insights for a case.

### Application Manager Routes

#### GET /api/application-manager/applications
Get all applications managed by the application manager.

#### GET /api/application-manager/applications/:applicationId
Get detailed application information.

#### GET /api/application-manager/applications/:applicationId/documents
Get documents for a specific application.

#### PATCH /api/application-manager/applications/:applicationId/decision
Approve or reject an application.

**Request Body:**
```json
{
  "decision": "approve",
  "comments": "Application meets all criteria"
}
```

#### GET /api/application-manager/team-performance
Get team performance metrics.

#### GET /api/application-manager/reports
Get various reports (approval_rates, loan_amounts, processing_times).

### Dashboard Routes

#### GET /api/dashboard/credit-officer
Get credit officer dashboard data.

#### GET /api/dashboard/application-manager
Get application manager dashboard data.

#### GET /api/dashboard/system
Get system-wide statistics (admin only).

## Database Schema

### Tables

1. **users**: User authentication and profile information
2. **loan_applications**: Loan application details and status
3. **documents**: Uploaded document information
4. **ai_analysis**: AI processing results and insights
5. **credit_appraisal_memos**: Credit appraisal memo details
6. **activity_logs**: System activity and audit trail
7. **otp_codes**: OTP codes for authentication

## Sample Data

The backend includes sample data for demonstration:

### Users
- **Credit Officer**: john.doe@creditmind.com (password: password)
- **Application Manager**: jane.smith@creditmind.com (password: password)

### Sample Applications
- LA-2024-001: Alice Johnson - Personal Loan - $50,000
- LA-2024-002: Bob Williams - Business Loan - $75,000
- LA-2024-003: Carol Davis - Education Loan - $25,000

## Error Handling

All API endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

### HTTP Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

## Security Features

- JWT token-based authentication
- Role-based access control
- Rate limiting
- Input validation
- File upload restrictions
- Activity logging
- CORS protection
- Helmet security headers

## Development

### Running Tests
```bash
npm test
```

### Database Initialization
The database is automatically initialized on server start with sample data.

### File Uploads
- Supported formats: JPEG, PNG, PDF, DOC, DOCX
- Maximum file size: 10MB
- Upload location: `./uploads/documents/`

## AI Features (Mock Implementation)

The AI features are currently mocked for demonstration:

1. **Document Analysis**: Extracts key information from uploaded documents
2. **Risk Assessment**: Calculates risk scores and recommendations
3. **Credit Scoring**: Generates credit scores and factor analysis
4. **Explainable AI**: Provides detailed explanations for AI decisions
5. **Credit Intelligence**: Offers market insights and recommendations

## Environment Variables

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
DB_PATH=./database/creditmind.db
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

## API Usage Examples

### Complete Credit Officer Workflow

1. **Login and get token**
2. **Get assigned cases**
3. **View case details**
4. **Upload documents**
5. **Trigger AI processing**
6. **Review AI analysis**
7. **Update case status**
8. **Generate credit appraisal memo**

### Complete Application Manager Workflow

1. **Login and get token**
2. **View dashboard**
3. **Review team performance**
4. **Examine pending applications**
5. **Make approval/rejection decisions**
6. **Generate reports**

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
