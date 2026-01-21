# WOPI Document Viewer

A DOCX document viewer using React and Node.js with the WOPI protocol for secure document access.

## What This Does

This project implements a WOPI host that serves DOCX files securely. Documents are rendered in the browser using client-side rendering (docx-preview library) after being fetched through WOPI-authenticated endpoints.

**Main Features:**
- WOPI protocol implementation (CheckFileInfo + GetFile endpoints)
- JWT token authentication
- Client-side DOCX rendering
- Clean React UI with Tailwind CSS

## Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, docx-preview  
**Backend:** Node.js, Express, JWT, Helmet, CORS

## Prerequisites

You'll need:
- Node.js v18+
- npm or yarn
- A DOCX file for testing

## Quick Start

### 1. Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Configure Backend

Create `.env` file in the `server` folder:

```env
NODE_ENV=development
PORT=3002
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
JWT_EXPIRY=15m
WOPI_HOST_URL=https://your-ngrok-url.ngrok-free.app
OFFICE_ONLINE_URL=https://view.officeapps.live.com/op/embed.aspx
FRONTEND_URL=http://localhost:5173
DOCUMENTS_PATH=./documents
```

### 3. Add a Sample Document

Put a DOCX file in `server/documents/` and name it `sample.docx`:

```bash
cd server
mkdir -p documents
# Copy your .docx file to documents/sample.docx
```

Or generate one using the provided script:

```bash
cd server
npm install docx  # if not already installed
node createSampleDocx.js
```

### 4. Start ngrok (Optional but Recommended)

If you want to test with external services or need HTTPS:

```bash
# Install ngrok globally
npm install -g ngrok

# Start ngrok pointing to your backend port
ngrok http 3002
```

Copy the HTTPS URL (looks like `https://abc123.ngrok-free.app`) and update `WOPI_HOST_URL` in `server/.env`.

### 5. Start the Backend

```bash
cd server
npm run dev
```

You should see:
```
🚀 WOPI Server running on port 3002
📝 Environment: development
🔗 WOPI Host URL: https://your-ngrok-url.ngrok-free.app
```

### 6. Start the Frontend

Open a new terminal:

```bash
cd client
npm run dev
```

You should see:
```
VITE ready in xxx ms
➜  Local:   http://localhost:5173/
```

### 7. Open the App

Go to `http://localhost:5173` in your browser and click "Open Document with WOPI Viewer".

---

## 🔍 How It Works

### 1. How the DOCX File is Served

#### File Storage
- DOCX files are stored in `server/documents/` directory
- Files are **not publicly accessible** via direct URLs
- Access is controlled through WOPI endpoints with token validation

#### WOPI Protocol
The application implements a **WOPI Host** that serves documents securely:

```
Client Request → JWT Token Validation → File Access → Secure Delivery
```

**Key Components:**

1. **Token Generation** (`tokenService.js`)
   - Creates JWT tokens with file ID and user ID
   - Tokens expire after 15 minutes
   - Signed with secret key (from .env)

2. **CheckFileInfo Endpoint** (`GET /wopi/files/:fileId`)
   - Validates access token
## How It Works

The flow is straightforward:

1. **User clicks "Open Document"**
   - Frontend calls `POST /api/wopi/session` with file ID
   
2. **Backend creates a session**
   - Generates JWT token (valid for 15 minutes)
   - Returns file URL and access token
   
3. **Frontend fetches the document**
   - Calls `GET /wopi/files/{fileId}/contents?access_token={token}`
   - Backend validates token and streams the DOCX file
   
4. Project Structure

```
├── client/                   # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── DocumentViewer.jsx    # Main viewer component
│   │   │   ├── ClientViewer.jsx      # DOCX renderer
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ErrorDisplay.jsx
│   │   ├── services/
│   │   │   └── api.js                # API calls
│   │   └── App.jsx
│   └── package.json
│
└── server/                   # Node.js backend
    ├── src/
    │   ├── config/
    │   │   ├── wopi.config.js        # WOPI settings
    │   │   └── cors.config.js        # CORS config
    │   ├── services/
    │   │   ├── tokenService.js       # JWT generation
    │   │   ├── fileService.js        # File operations
    │   │   └── wopiService.js        # WOPI logic
    │   ├── middleware/
    │   │   └── wopiAuth.js           # Token validation
    │   ├── controllers/
    │   │   ├── wopiController.js     # WOPI endpoints
    │   │   └── sessionController.js  # Session API
    │   ├── routes/
    │   └── server.js                 # Express app
    ├── documents/
    │   └── sample.docx               # Your test file
    └── package.json
```
## 📁 Project Structure

```
aarush-infotech-assignment/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── DocumentViewer.jsx   # Main component
│   │   │   ├── OfficeFrame.jsx      # iframe wrapper
│   │   │   ├── LoadingSpinner.jsx   # Loading UI
│   │   │   └── ErrorDisplay.jsx     # Error UI
│   │   ├── services/
│   │   │   └── api.js               # API client
│   │   ├── App.jsx                  # Root component
│   │   ├── main.jsx                 # Entry point
│   │   └── index.css                # Tailwind CSS
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env.example
│   └── package.json
│
├── server/                          # Node.js Backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── wopi.config.js       # WOPI settings
│   │   │   └── cors.config.js       # CORS settings
│   │   ├── services/
│   │   │   ├── tokenService.js      # JWT handling
│   │   │   ├── fileService.js       # File operations
│   │   │   └── wopiService.js       # WOPI logic
│   │   ├── middleware/
│   │   │   ├── wopiAuth.js          # Token validation
│   │   │   └── errorHandler.js      # Error handling
│   │   ├── controllers/
│   │   │   ├── wopiController.js    # WOPI endpoints
│   │   │   └── sessionController.js # Session management
│   │   ├── routes/
│   │   │   ├── wopi.routes.js       # WOPI routes
│   │   │   └── api.routes.js        # API routes
│   │   └── server.js                # Express app
│   ├── documents/
│   │   └── .gitkeep                 # Sample file location
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md                        # This file
```

---

## 📡 API Documentation

### Session Endpoints

#### Create WOPI Session
```http
POST /api/wopi/session
Content-Type: application/json

{
  "fileId": "sample",
  "userId": "user123"  // optional
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "wopiSrc": "https://abc123.ngrok.io/wopi/files/sample",
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "accessTokenTtl": 900000,
    "viewerUrl": "https://view.officeapps.live.com/op/embed.aspx?src=..."
  }
}
```

#### Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "success": true,
  "message": "WOPI server is running",
  "timestamp": "2026-01-21T..."
}
```

### WOPI Endpoints

#### CheckFileInfo
```http
GET /wopi/files/:fileId?access_token={token}
```

#### GetFile
```http
GET /wopi/files/:fileId/contents?access_token={token}
```

---

## 🔒 Security

### Implemented Security Measures

1. **JWT Token Authentication**
   - Short-lived tokens (15 minutes)
   - Signed with secret key
   - Validated on every WOPI request

2. **CORS Configuration**
   - Whitelist of allowed origins
   - Office Online domains included
   - Credentials support enabled

3. **Security Headers** (via Helmet)
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: SAMEORIGIN
   - Strict-Transport-Security
   - Content-Security-Policy

4. **No Direct File Access**
   - Files not served via static routes
   - All access through WOPI endpoints
   - Token validation required

5. **Environment Variables**
   - No hardcoded secrets
   - JWT secret from .env
   - Configuration externalized

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Document Doesn't Load

**Symptom:** Blank iframe or loading forever

**Solutions:**
- ✅ Ensure ngrok is running
- ✅ Update WOPI_HOST_URL in .env with ngrok HTTPS URL
- ✅ Restart backend server after updating .env
- ✅ Check browser console for CORS errors
- ✅ Verify sample.docx exists in server/documents/

#### 2. Office Online Shows Error

**Symptom:** "We can't open this document" in iframe

**Solutions:**
- ✅ Ensure WOPI_HOST_URL is HTTPS (Office Online requires it)
- ✅ Check ngrok is still running (tunnels expire after 2 hours on free plan)
- ✅ Verify CheckFileInfo returns valid JSON
- ✅ Check server logs for errors

#### 3. CORS Errors

**Symptom:** Browser console shows CORS policy errors

**Solutions:**
- ✅ Verify FRONTEND_URL in server/.env matches React dev server
- ✅ Check cors.config.js includes all Office Online domains
- ✅ Ensure credentials: true in CORS config

#### 4. Token Expired

**Symptom:** 401 Unauthorized after 15 minutes

**Solutions:**
- ✅ Click "Try Again" to generate new token
- ✅ Increase JWT_EXPIRY in .env if needed

#### 5. File Not Found

**Symptom:** Backend returns "File not found: sample"

**Solutions:**
- ✅ Ensure sample.docx exists in server/documents/
- ✅ Check file permissions (readable by Node process)
- ✅ Verify DOCUMENTS_PATH in .env

---

## 📚 Additional Resources

- [Microsoft WOPI Protocol Documentation](https://docs.microsoft.com/en-us/microsoft-365/cloud-storage-partner-program/rest/)
- [Office Online Integration Guide](https://docs.microsoft.com/en-us/microsoft-365/cloud-storage-partner-program/online/)
- [Office Add-ins Documentation](https://docs.microsoft.com/en-us/office/dev/add-ins/)

---

## 📝 License

MIT

---

**Happy Document Viewing! 📄**
## API Endpoints

### Create Session
```http
POST /api/wopi/session
Body: { "fileId": "sample" }
```

Returns session data with access token and viewer URL.

### Health Check
```http
GET /api/health
```

### WOPI CheckFileInfo
```http
GET /wopi/files/:fileId?access_token={token}
```

Returns file metadata (name, size, version).

### WOPI GetFile
```http
GET /wopi/files/:fileId/contents?access_token={token}
```

Streams the DOCX file binary.

## Common Issues

**Document won't render:**
- Check if `sample.docx` exists in `server/documents/`
- Verify it's a valid DOCX file (not .doc or corrupted)
- Check browser console for errors

**CORS errors:**
- Make sure FRONTEND_URL in server/.env matches your React dev server port
- Default is `http://localhost:5173`, change if yours is different

**Token expired:**
- Tokens are valid for 15 minutes
- Just click the button again to get a new token

**Port conflicts:**
- Backend uses port 3002
- Frontend uses port 5173
- Change in `.env` files if these ports are busy

## Notes

- The DOCX file is served securely through WOPI endpoints, not as a public static file
- JWT tokens expire after 15 minutes for security
- Using ngrok is optional - only needed if you want to test with external services
- The current implementation uses client-side rendering (docx-preview) instead of Office Online to avoid ngrok free tier limitations

## What's WOPI?

WOPI (Web Application Open Platform Interface) is Microsoft's protocol for serving Office documents. This project implements a WOPI host that:
- Authenticates requests with JWT tokens
- Serves file metadata via CheckFileInfo endpoint
- Streams file contents via GetFile endpoint
- Works with Office Online or other WOPI clients

The implementation follows Microsoft's WOPI specification but uses client-side rendering for the actual document display.