const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const validator = require('validator');

// In-memory storage for demo purposes
let users = [];

class AuthService {
    constructor() {
        this.jwtSecret = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
        this.jwtExpiry = '7d';
    }

    async signup(email, password, name) {
        try {
            // Validation
            if (!validator.isEmail(email)) {
                throw new Error('Invalid email format');
            }
            if (!validator.isLength(password, { min: 8 })) {
                throw new Error('Password must be at least 8 characters long');
            }
            if (!validator.isLength(name, { min: 2 })) {
                throw new Error('Name must be at least 2 characters long');
            }

            // Check if user already exists
            const existingUser = users.find(user => user.email === email);
            if (existingUser) {
                throw new Error('User already exists with this email');
            }

            // Hash password
            const saltRounds = 12;
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            // Create user
            const user = {
                id: Date.now().toString(),
                email,
                password: hashedPassword,
                name,
                createdAt: new Date(),
                isActive: true
            };

            users.push(user);

            // Generate JWT token
            const token = jwt.sign(
                { userId: user.id, email: user.email },
                this.jwtSecret,
                { expiresIn: this.jwtExpiry }
            );

            return {
                success: true,
                message: 'User created successfully',
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    async login(email, password) {
        try {
            // Validation
            if (!validator.isEmail(email)) {
                throw new Error('Invalid email format');
            }

            // Find user
            const user = users.find(u => u.email === email);
            if (!user) {
                throw new Error('Invalid email or password');
            }

            if (!user.isActive) {
                throw new Error('Account is deactivated');
            }

            // Verify password
            const isValidPassword = await bcrypt.compare(password, user.password);
            if (!isValidPassword) {
                throw new Error('Invalid email or password');
            }

            // Generate JWT token
            const token = jwt.sign(
                { userId: user.id, email: user.email },
                this.jwtSecret,
                { expiresIn: this.jwtExpiry }
            );

            return {
                success: true,
                message: 'Login successful',
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    async getProfile(userId) {
        try {
            const user = users.find(u => u.id === userId);
            if (!user) {
                throw new Error('User not found');
            }

            return {
                success: true,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    createdAt: user.createdAt
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    verifyToken(token) {
        try {
            const decoded = jwt.verify(token, this.jwtSecret);
            return {
                success: true,
                userId: decoded.userId,
                email: decoded.email
            };
        } catch (error) {
            return {
                success: false,
                error: 'Invalid or expired token'
            };
        }
    }
}

module.exports = AuthService;
