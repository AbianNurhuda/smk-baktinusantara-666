import React, { createContext, useState, useEffect, useContext } from 'react';
import { apiFetch } from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('admin_token'));
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const login = async (email, password) => {
        try {
            // Mocking the backend response
            const data = {
                token: 'mock_admin_token_12345',
                user: { id: 1, name: 'Admin Perusahaan', email: email, role: 'admin' }
            };

            // Simulate slight delay
            await new Promise(resolve => setTimeout(resolve, 500));

            localStorage.setItem('admin_token', data.token);
            setToken(data.token);
            setUser(data.user);
            setIsAuthenticated(true);
            return { success: true };
        } catch (error) {
            return { success: false, message: 'Tidak dapat terhubung ke server.' };
        }
    };

    const logout = async () => {
        try {
            if (token) {
                // Ignore errors on logout
                await apiFetch('/api/admin/logout', { method: 'POST' });
            }
        } catch (e) {
            // Silent
        } finally {
            localStorage.removeItem('admin_token');
            setToken(null);
            setUser(null);
            setIsAuthenticated(false);
        }
    };

    const checkAuthStatus = async () => {
        if (!token) {
            setIsLoading(false);
            return;
        }

        try {
            const response = await apiFetch('/api/admin/me');
            if (response.ok) {
                const data = await response.json();
                setUser(data);
                setIsAuthenticated(true);
            } else {
                // Token invalid
                logout();
            }
        } catch (error) {
            // Network error or other
            logout();
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        checkAuthStatus();

        // Listen for 401 Unauthorized from api.js
        const handleUnauthorized = () => {
            logout();
        };

        window.addEventListener('auth:unauthorized', handleUnauthorized);
        return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
    }, [token]);

    return (
        <AuthContext.Provider value={{
            user,
            token,
            isAuthenticated,
            isLoading,
            login,
            logout,
            role: user?.role // Helper for RBAC
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
