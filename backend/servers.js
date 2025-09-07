require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyparser = require('body-parser');
const helmet = require('helmet');
const AuthService = require('./auth');
const { authenticateToken, createRateLimit, validateSignup, validateLogin } = require('./middleware');

const app = express();

// Security middleware
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS configuration - Allow all localhost ports for development
app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        
        // Allow all localhost ports for development
        if (origin.match(/^http:\/\/localhost:\d+$/)) {
            return callback(null, true);
        }
        
        // Allow specific production domains if needed
        const allowedOrigins = [
            'http://localhost:3000',
            'http://localhost:5173', 
            'http://localhost:5174',
            'http://localhost:4173',
            'http://localhost:4174'
        ];
        
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        
        callback(new Error('Not allowed by CORS'));
    },
    credentials: true
}));
app.use(bodyparser.json({ limit: '10mb' }));
app.use(bodyparser.urlencoded({ extended: true, limit: '10mb' }));

const port = process.env.PORT || 4000;
const authService = new AuthService();

// In-memory storage for resumes
let resumes = [];

// Rate limiting (disabled for development testing)
const authRateLimit = createRateLimit(15 * 60 * 1000, 1000); // 1000 requests per 15 minutes
const generalRateLimit = createRateLimit(15 * 60 * 1000, 1000); // 1000 requests per 15 minutes

// app.use(generalRateLimit); // Temporarily disabled for testing

// Authentication endpoints
app.post('/auth/signup', validateSignup, async (req, res) => {
    try {
        const { email, password, name } = req.body;
        const result = await authService.signup(email, password, name);
        
        if (result.success) {
            res.status(201).json(result);
        } else {
            res.status(400).json(result);
        }
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

app.post('/auth/login', validateLogin, async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await authService.login(email, password);
        
        if (result.success) {
            res.json(result);
        } else {
            res.status(401).json(result);
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

app.get('/auth/me', authenticateToken, async (req, res) => {
    try {
        const result = await authService.getProfile(req.user.userId);
        
        if (result.success) {
            res.json(result);
        } else {
            res.status(404).json(result);
        }
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

// Resume endpoints (updated to match specification)
app.post('/resume', authenticateToken, async (req, res) => {
    try {
        const resume = req.body;
        
        // Add user ID and timestamps
        const resumeData = {
            id: Date.now().toString(),
            ...resume,
            userId: req.user.userId,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        
        resumes.push(resumeData);
        
        res.status(201).json({
            success: true,
            id: resumeData.id,
            message: 'Resume created successfully'
        });
    } catch (error) {
        console.error('Create resume error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create resume'
        });
    }
});

app.get('/resume', authenticateToken, async (req, res) => {
    try {
        const userResumes = resumes
            .filter(resume => resume.userId === req.user.userId)
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
            .map(resume => ({
                id: resume.id,
                title: resume.title || 'Untitled Resume',
                createdAt: resume.createdAt,
                updatedAt: resume.updatedAt
            }));
        
        res.json({
            success: true,
            resumes: userResumes
        });
    } catch (error) {
        console.error('Get resumes error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch resumes'
        });
    }
});

app.get('/resume/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        
        const resume = resumes.find(r => r.id === id && r.userId === req.user.userId);
        
        if (!resume) {
            return res.status(404).json({
                success: false,
                error: 'Resume not found'
            });
        }
        
        res.json({
            success: true,
            resume: resume
        });
    } catch (error) {
        console.error('Get resume error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch resume'
        });
    }
});

app.put('/resume/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        const resumeIndex = resumes.findIndex(r => r.id === id && r.userId === req.user.userId);
        
        if (resumeIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Resume not found'
            });
        }
        
        // Update resume
        resumes[resumeIndex] = {
            ...resumes[resumeIndex],
            ...updateData,
            id: resumes[resumeIndex].id, // Keep original ID
            userId: resumes[resumeIndex].userId, // Keep original userId
            updatedAt: new Date()
        };
        
        res.json({
            success: true,
            message: 'Resume updated successfully'
        });
    } catch (error) {
        console.error('Update resume error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update resume'
        });
    }
});

app.delete('/resume/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        
        const resumeIndex = resumes.findIndex(r => r.id === id && r.userId === req.user.userId);
        
        if (resumeIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Resume not found'
            });
        }
        
        resumes.splice(resumeIndex, 1);
        
        res.json({
            success: true,
            message: 'Resume deleted successfully'
        });
    } catch (error) {
        console.error('Delete resume error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete resume'
        });
    }
});

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Resume Builder API is running',
        version: '1.0.0'
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});