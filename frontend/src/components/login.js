import React, { useState, useEffect, useCallback } from 'react';

const BACKGROUND_GIFS = [
    '81b21e37aa109ad21b081b69a8c43d81.gif',
    'giphy (1).gif',
    'giphy-downsized.gif',
    'giphy.gif' 
];
const BACKGROUND_CHANGE_INTERVAL = 5000; 

const Login = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % BACKGROUND_GIFS.length);
        }, BACKGROUND_CHANGE_INTERVAL); 

        return () => clearInterval(interval);
    }, []);


    const handleGoogleLogin = useCallback(() => {
        const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
        window.location.href = `${backendUrl}/api/auth/google`;
    }, []);

    return (
        <div className="relative flex items-center justify-center min-h-screen bg-gray-900 overflow-hidden">
            
            {/* */}
            <div
                key={currentIndex}
                className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out"
                style={{ 
                    backgroundImage: `url('/${BACKGROUND_GIFS[currentIndex]}')`,
                    opacity: 0.4
                }}
            />

            <div className="relative z-10 p-10 bg-gray-800/70 border border-gray-700 rounded-lg shadow-xl text-center backdrop-blur-sm">
                <h1 className="text-4xl font-bold text-green-400 mb-2 font-breakingbad">
                    Heisenberg's Auth Lab
                </h1>
                <p className="text-gray-300 mb-8">"I am the one who logs in"</p>
                <button
                    onClick={handleGoogleLogin}
                    className="flex items-center justify-center w-full px-4 py-3 font-semibold text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors duration-300"
                >
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google Logo" className="w-6 h-6 mr-3" />
                    Entrar com Google
                </button>
            </div>
        </div>
    );
};

export default Login;