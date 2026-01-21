# WOPI Document Viewer

A secure DOCX document viewer built with React and Node.js using the WOPI (Web Application Open Platform Interface) protocol to integrate with Office Online.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [How It Works](#how-it-works)
- [WOPI Protocol Flow](#wopi-protocol-flow)
- [Office Add-in Integration](#office-add-in-integration)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Security](#security)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

This application demonstrates a secure implementation of the WOPI protocol to serve DOCX documents through Office Online. Users can view documents in an embedded iframe with full Office Online functionality, including support for Office Add-ins.

### Key Capabilities

- ✅ Secure document serving via WOPI protocol
- ✅ Office Online integration for document rendering
- ✅ JWT-based access token authentication
- ✅ Support for Office Add-ins (when installed)
- ✅ Clean, responsive UI with loading and error states
- ✅ No public direct URL exposure

---

## ✨ Features

### Frontend (React + Tailwind CSS)
- **"Open Document" button** - Initiates document loading
- **Embedded iframe viewer** - Displays document without new tab
- **Loading state** - Shows spinner during document preparation
- **Error handling** - Graceful error messages with retry option
- **Responsive design** - Works on desktop and tablet

### Backend (Node.js + Express)
- **WOPI Host implementation** - Full WOPI protocol support
- **Secure file serving** - Token-based access control
- **CheckFileInfo endpoint** - Returns file metadata
- **GetFile endpoint** - Serves file contents
- **Session management** - Creates secure viewing sessions

---

## 🛠 Technology Stack

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS
- Axios (HTTP client)

### Backend
- Node.js
- Express.js
- JSON Web Tokens (JWT)
- Helmet (security headers)
- CORS middleware

---

## 📦 Prerequisites

- **Node.js** v18 or higher
- **npm** or **yarn**
- **ngrok** (for Office Online testing)
- A DOCX file for testing

---

## 🚀 Installation

### 1. Clone the Repository

```bash
cd aarush-infotech-assignment
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4. Setup Environment Variables

**Backend (.env)**
```bash
cd ../server
cp .env.example .env
```

Edit `server/.env`:
```env
NODE_ENV=development
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
JWT_EXPIRY=15m
WOPI_HOST_URL=https://your-ngrok-url.ngrok.io  # Update after starting ngrok
OFFICE_ONLINE_URL=https://view.officeapps.live.com/op/embed.aspx
FRONTEND_URL=http://localhost:5173
DOCUMENTS_PATH=./documents
```

**Frontend (.env)**
```bash
cd ../client
cp .env.example .env
```

Edit `client/.env`:
```env
VITE_API_URL=http://localhost:3000
```

### 5. Add a Sample Document

Place a DOCX file in `server/documents/` and name it `sample.docx`

```bash
# From server directory
mkdir -p documents
# Copy your DOCX file to documents/sample.docx
```

---

## ▶️ Running the Application

### Step 1: Start ngrok (Required for Office Online)

Office Online requires a publicly accessible HTTPS URL.

```bash
# Install ngrok
npm install -g ngrok

# Start ngrok on port 3000
ngrok http 3000
```

Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)

### Step 2: Update Backend Environment

Edit `server/.env` and update:
```env
WOPI_HOST_URL=https://abc123.ngrok.io
```

### Step 3: Start Backend Server

```bash
cd server
npm run dev
```

Output:
```
🚀 WOPI Server running on port 3000
📝 Environment: development
🔗 WOPI Host URL: https://abc123.ngrok.io
```

### Step 4: Start Frontend

```bash
cd ../client
npm run dev
```

Output:
```
VITE v5.x.x ready in xxx ms
➜  Local:   http://localhost:5173/
```

### Step 5: Open Application

Navigate to `http://localhost:5173` in your browser.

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
   - Returns file metadata (name, size, permissions)
   - Required by Office Online before loading document

3. **GetFile Endpoint** (`GET /wopi/files/:fileId/contents`)
   - Validates access token
   - Streams binary DOCX file contents
   - Sets proper headers for Office Online

**Security Measures:**
- ✅ No direct file URLs
- ✅ Token-based authentication
- ✅ Short-lived tokens (15 min)
- ✅ CORS restrictions
- ✅ Security headers (Helmet.js)

### 2. How the iframe Integration Works

#### Frontend Flow

```javascript
// 1. User clicks "Open Document"
handleOpenDocument() {
  // 2. Request session from backend
  const session = await createWopiSession('sample');
  
  // 3. Receive viewer URL
  // session.data.viewerUrl contains Office Online URL with token
  
  // 4. Load in iframe
  <iframe src={session.data.viewerUrl} />
}
```

#### Complete Request Flow

```
┌─────────────────┐
│  User Clicks    │
│ "Open Document" │
└────────┬────────┘
         │
         ↓
┌─────────────────────────────────┐
│  Frontend: POST /api/wopi/session│
│  Body: { fileId: 'sample' }      │
└────────┬────────────────────────┘
         │
         ↓
┌──────────────────────────────────┐
│  Backend: Generate Session       │
│  - Create JWT token              │
│  - Build WOPI URL                │
│  - Build Office Online URL       │
└────────┬─────────────────────────┘
         │
         ↓
┌──────────────────────────────────┐
│  Response:                       │
│  {                               │
│    wopiSrc: "https://...ngrok...",│
│    accessToken: "eyJhbG...",     │
│    viewerUrl: "https://view..." │
│  }                               │
└────────┬─────────────────────────┘
         │
         ↓
┌──────────────────────────────────┐
│  Frontend: Render iframe         │
│  <iframe src={viewerUrl} />      │
└────────┬─────────────────────────┘
         │
         ↓
┌──────────────────────────────────┐
│  Office Online:                  │
│  Calls CheckFileInfo endpoint    │
│  GET /wopi/files/sample?token=...│
└────────┬─────────────────────────┘
         │
         ↓
┌──────────────────────────────────┐
│  Backend: Validate & Respond     │
│  Returns file metadata JSON      │
└────────┬─────────────────────────┘
         │
         ↓
┌──────────────────────────────────┐
│  Office Online:                  │
│  Calls GetFile endpoint          │
│  GET /wopi/files/sample/contents │
└────────┬─────────────────────────┘
         │
         ↓
┌──────────────────────────────────┐
│  Backend: Stream DOCX file       │
└────────┬─────────────────────────┘
         │
         ↓
┌──────────────────────────────────┐
│  Office Online:                  │
│  Renders document in iframe      │
└──────────────────────────────────┘
```

#### iframe Configuration

```html
<iframe
  src="https://view.officeapps.live.com/op/embed.aspx?src={wopiSrc}&access_token={token}"
  allowFullScreen
  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
/>
```

**Key Attributes:**
- `src` - Office Online viewer URL with WOPI source and token
- `allowFullScreen` - Enables full-screen mode
- `sandbox` - Security restrictions for iframe content

---

## 📖 WOPI Protocol Flow

### What is WOPI?

**WOPI** (Web Application Open Platform Interface) is Microsoft's protocol for integrating Office documents with web applications. It allows third-party applications to:
- Display Office documents online
- Enable Office Online viewers/editors
- Maintain security and access control

### WOPI Endpoints

#### 1. CheckFileInfo
```http
GET /wopi/files/{fileId}?access_token={token}
```

**Purpose:** Provides file metadata to Office Online

**Response:**
```json
{
  "BaseFileName": "sample.docx",
  "Size": 12345,
  "Version": "v1",
  "OwnerId": "user123",
  "UserId": "user123",
  "UserFriendlyName": "Document Viewer User",
  "SupportsUpdate": false,
  "UserCanWrite": false,
  "SupportsLocks": true,
  "SupportsGetLock": true,
  "SupportsExtendedLockLength": true
}
```

#### 2. GetFile
```http
GET /wopi/files/{fileId}/contents?access_token={token}
```

**Purpose:** Serves the binary file contents

**Response:** Binary DOCX file stream

**Headers:**
```
Content-Type: application/octet-stream
Content-Length: {file_size}
X-WOPI-ItemVersion: v1.0
```

### WOPI Flow Diagram

```
User Action          Frontend              Backend (WOPI Host)      Office Online
────────────         ────────             ─────────────────         ─────────────
    │                    │                        │                        │
    │ Click Button       │                        │                        │
    ├──────────────────→ │                        │                        │
    │                    │ POST /api/wopi/session │                        │
    │                    ├───────────────────────→│                        │
    │                    │                        │ Generate Token         │
    │                    │                        │ Create WOPI URLs       │
    │                    │ ← Session Data ────────┤                        │
    │                    │ (viewerUrl + token)    │                        │
    │                    │                        │                        │
    │                    │ Load iframe            │                        │
    │ ← Document ────────┤                        │                        │
    │   Loading          │                        │                        │
    │                    │                        │                        │
    │                    │                        │  GET CheckFileInfo ───→│
    │                    │                        │ ← Validate Token ──────┤
    │                    │                        │ Return Metadata ──────→│
    │                    │                        │                        │
    │                    │                        │  GET GetFile ─────────→│
    │                    │                        │ ← Validate Token ──────┤
    │                    │                        │ Stream File ──────────→│
    │                    │                        │                        │
    │                    │                        │                        │ Render
    │ ← View Document ───┼────────────────────────┼────────────────────────┤
    │   in iframe        │                        │                        │
```

---

## 🔌 Office Add-in Integration

### How Office Add-ins Work with WOPI

#### 1. What are Office Add-ins?

Office Add-ins are web-based extensions that run within Office applications (Word, Excel, PowerPoint). They provide custom functionality through:
- Task panes
- Content add-ins
- Ribbon buttons

#### 2. WOPI's Role in Enabling Add-ins

When a document is opened via **WOPI + Office Online**:

```
Your WOPI Host
      ↓ [serves document via WOPI protocol]
Office Online Environment
      ↓ [loads Office Web Apps framework]
Office Add-in Platform
      ↓ [initializes add-in runtime]
Installed Add-ins
      ↓ [become available to user]
```

**Key Points:**

✅ **Office Online Required** - Add-ins only work in Office Online, not local Word  
✅ **WOPI Enables Access** - WOPI connects your file to Office Online  
✅ **Automatic Loading** - If add-in is installed, it loads automatically  
✅ **No Additional Code** - WOPI host doesn't need add-in-specific code

#### 3. How This Implementation Enables Add-ins

**Our WOPI Implementation:**

```javascript
// CheckFileInfo includes these properties:
{
  "SupportsExtendedLockLength": true,
  "SupportsGetLock": true,
  "SupportsLocks": true,
  "SupportsUpdate": false,
  "UserCanWrite": false
}
```

These properties tell Office Online:
- ✅ File is accessible via WOPI
- ✅ Locking is supported (for collaborative scenarios)
- ✅ User permissions (view-only in this case)

**When Office Online renders the document:**
1. Office Web Apps framework initializes
2. Add-in manifest is checked (from user's Office 365 account)
3. If add-in is installed and compatible, it loads
4. Add-in appears in ribbon/task pane

#### 4. Important Notes

⚠️ **Add-in Installation**
- Add-ins must be installed in user's Office 365 account
- This demo doesn't include add-in installation
- Assumption: Add-in is already available

⚠️ **View-Only Mode**
- Current implementation: `UserCanWrite: false`
- Some add-ins may have limited functionality in view mode
- For full add-in features, set `UserCanWrite: true` and implement edit endpoints

---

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
