import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [navigateCallback, setNavigateCallback] = useState(null);

    const API_BASE_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000/';

    // Set up axios interceptor for token
    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
        } else {
            localStorage.removeItem('token');
        }
    }, [token]);

    // Check if user is logged in on app start
    useEffect(() => {
        const checkAuth = async () => {
            if (token) {
                try {
                    const response = await fetch(`${API_BASE_URL}auth/me`, {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        }
                    });

                    if (response.ok) {
                        const data = await response.json();
                        setUser(data.user);
                    } else {
                        // Token is invalid
                        setToken(null);
                        setUser(null);
                    }
                } catch (error) {
                    console.error('Auth check failed:', error);
                    setToken(null);
                    setUser(null);
                }
            }
            setLoading(false);
        };

        checkAuth();
    }, [token, API_BASE_URL]);

    const signup = async (email, password, name) => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}auth/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password, name })
            });

            const data = await response.json();

            if (data.success) {
                setToken(data.token);
                setUser(data.user);
                toast.success('Account created successfully!');
                return { success: true };
            } else {
                toast.error(data.error || 'Signup failed');
                return { success: false, error: data.error };
            }
        } catch (error) {
            console.error('Signup error:', error);
            toast.error('Network error. Please try again.');
            return { success: false, error: 'Network error' };
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                setToken(data.token);
                setUser(data.user);
                toast.success('Login successful!');
                return { success: true };
            } else {
                toast.error(data.error || 'Login failed');
                return { success: false, error: data.error };
            }
        } catch (error) {
            console.error('Login error:', error);
            toast.error('Network error. Please try again.');
            return { success: false, error: 'Network error' };
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        toast.success('Logged out successfully');
        
        // Redirect to login page
        if (navigateCallback) {
            navigateCallback('/login');
        } else {
            // Fallback to window.location if no navigate callback is set
            window.location.href = '/login';
        }
    };

    const updateProfile = async (updateData) => {
        try {
            const response = await fetch(`${API_BASE_URL}auth/me`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updateData)
            });

            const data = await response.json();

            if (data.success) {
                // Refresh user data
                const profileResponse = await fetch(`${API_BASE_URL}auth/me`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (profileResponse.ok) {
                    const profileData = await profileResponse.json();
                    setUser(profileData.user);
                }
                toast.success('Profile updated successfully!');
                return { success: true };
            } else {
                toast.error(data.error || 'Update failed');
                return { success: false, error: data.error };
            }
        } catch (error) {
            console.error('Update profile error:', error);
            toast.error('Network error. Please try again.');
            return { success: false, error: 'Network error' };
        }
    };

    const setNavigate = (navigateFn) => {
        setNavigateCallback(() => navigateFn);
    };

    const value = {
        user,
        token,
        loading,
        signup,
        login,
        logout,
        updateProfile,
        setNavigate,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
