# Resume Builder Platform

A modern, full-stack resume building platform that allows users to create, manage, and download professional resumes with a beautiful, responsive interface.

## 🚀 Features

### MVP Features (Must-Have)
- ✅ **Secure Authentication** - Custom JWT-based authentication system
- ✅ **Resume Builder Form** - Complete forms for personal details, education, experience, and skills
- ✅ **Multiple Resume Management** - Save and manage multiple resume versions
- ✅ **Interactive Dashboard** - View, edit, and manage all resumes
- ✅ **PDF Download** - Download resumes as professional PDF files
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile

### Optional Features (Good-to-Have)
- 🔄 **Multiple PDF Templates** - Various professional resume templates
- 🔄 **Rich Text Editing** - Advanced text formatting in resume sections
- 🔄 **Shareable Public Links** - Share resumes with public URLs
- 🔄 **Profile Picture Upload** - Add profile pictures to resumes

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Router** - Client-side routing for single-page application
- **React Toastify** - Beautiful toast notifications
- **jsPDF + html2canvas** - PDF generation from HTML content
- **Lucide React** - Beautiful, customizable icons

### Backend
- **Node.js** - JavaScript runtime for server-side development
- **Express.js** - Fast, unopinionated web framework
- **MongoDB** - NoSQL database for flexible data storage
- **JWT** - JSON Web Tokens for secure authentication
- **bcryptjs** - Password hashing for security
- **Helmet** - Security middleware for Express
- **Express Rate Limit** - Rate limiting to prevent abuse
- **Validator** - Input validation and sanitization

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **Nodemon** - Development server auto-restart

## 📁 Project Structure

```
Resume-Builder/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── auth/         # Authentication components
│   │   │   ├── pdf/          # PDF generation components
│   │   │   └── ui/           # Base UI components
│   │   ├── context/          # React context providers
│   │   ├── dashboard/        # Dashboard pages and components
│   │   ├── utils/            # Utility functions
│   │   └── ...
│   ├── public/               # Static assets
│   └── package.json
├── backend/                  # Node.js backend API
│   ├── servers.js            # Main server file
│   ├── auth.js               # Authentication service
│   ├── middleware.js         # Express middleware
│   ├── env.example           # Environment variables template
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Resume-Builder
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your MongoDB connection string and JWT secret
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   # Create .env file with VITE_SERVER_URL=http://localhost:4000
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:4000

### Environment Variables

#### Backend (.env)
```env
MONGO=mongodb://localhost:27017/ResumeBuilder
JWT_SECRET=your-super-secret-jwt-key-change-in-production
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

#### Frontend (.env)
```env
VITE_SERVER_URL=http://localhost:4000
```

## 📚 API Documentation

### Authentication Endpoints

#### POST /auth/signup
Register a new user account
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

#### POST /auth/login
Login with email and password
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### GET /auth/me
Get current user profile (requires authentication)

### Resume Endpoints

#### POST /resume
Create a new resume (requires authentication)
```json
{
  "title": "Software Engineer Resume",
  "personal": { ... },
  "summary": "...",
  "experience": [ ... ],
  "education": [ ... ],
  "skills": [ ... ]
}
```

#### GET /resume
Get all resumes for the authenticated user

#### GET /resume/:id
Get a specific resume by ID

#### PUT /resume/:id
Update a resume by ID

#### DELETE /resume/:id
Delete a resume by ID

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcryptjs with salt rounds
- **Rate Limiting** - Prevents brute force attacks
- **Input Validation** - Server-side validation and sanitization
- **CORS Protection** - Configured for specific origins
- **Helmet Security** - Security headers and protection

## 🎨 UI/UX Features

- **Modern Design** - Clean, professional interface
- **Responsive Layout** - Works on all device sizes
- **Dark/Light Theme** - User preference support
- **Smooth Animations** - Enhanced user experience
- **Loading States** - Clear feedback during operations
- **Error Handling** - User-friendly error messages

## 🚀 Deployment

### Frontend (Netlify/Vercel)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to your hosting platform
3. Set environment variables in your hosting platform

### Backend (Railway/Heroku/DigitalOcean)
1. Set up MongoDB Atlas or use a managed MongoDB service
2. Deploy the backend code
3. Set environment variables
4. Ensure the backend URL is accessible from the frontend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🎯 Future Enhancements

- [ ] Multiple resume templates
- [ ] Advanced PDF customization
- [ ] Resume analytics and insights
- [ ] Team collaboration features
- [ ] Resume version control
- [ ] Integration with job boards
- [ ] AI-powered resume optimization

---

**Built with ❤️ by the Resume Builder Team**