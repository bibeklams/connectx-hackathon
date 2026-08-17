# 🚀 ConnectX Hackathon

A full-stack hackathon registration platform built to provide a simple and professional experience for teams to register for the ConnectX Hackathon.

The project includes a React-based frontend, a Node.js/Express backend, MongoDB for data persistence, and automated registration confirmation emails using Nodemailer.

---

## ✨ Features

### 🎨 Frontend
- Modern responsive hackathon landing page
- Hero section
- About section
- Hackathon tracks
- Event timeline
- Prize section
- Team registration form
- Dynamic team member fields
- Form validation with Formik & Yup
- API integration with Axios
- Responsive design with Tailwind CSS

### ⚙️ Backend
- RESTful API architecture
- Layered architecture
- Team registration
- Duplicate email validation
- MongoDB database integration
- Mongoose schema validation
- Centralized error handling
- Automated registration confirmation emails
- Environment-based configuration

### 📧 Email
After successful registration, the registered email receives a confirmation email containing the registration details.

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | UI development |
| Vite | Development & build tool |
| Tailwind CSS | Styling |
| Formik | Form management |
| Yup | Form validation |
| Axios | API communication |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| Nodemailer | Email service |
| HTTP Errors | Error handling |

---

## 🏗️ Project Architecture

The backend follows a layered architecture:

```text
Request
   ↓
Route
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
Mongoose
   ↓
MongoDB
