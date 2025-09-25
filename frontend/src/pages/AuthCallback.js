import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const AuthCallback = () => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const token = params.get('token');

        if (token) {
            localStorage.setItem('jwt_token', token);
            navigate('/dashboard');
        } else {
            navigate('/');
        }
    }, [location, navigate]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <p className="text-xl">Autenticando...</p>
        </div>
    );
};

export default AuthCallback;