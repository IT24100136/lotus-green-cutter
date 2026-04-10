import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // SIMPLE SECURITY: Hardcoded password
        if (password === 'udm12345') {
            // Save a simple "session" flag
            sessionStorage.setItem('isAdmin', 'true');
            navigate('/admin/dashboard');
        } else {
            setError('Incorrect Password');
        }
    };

    return (
        <div className="flex items-center justify-center h-[60vh]">
            <div className="bg-white p-10 rounded-xl shadow-xl w-full max-w-md border-t-4 border-lotusGreen">
                <h2 className="text-2xl font-bold mb-6 text-center text-lotusDark">Admin Login</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="password"
                        placeholder="Enter Password"
                        className="w-full p-3 border border-gray-300 rounded mb-4 focus:outline-none focus:border-lotusTeal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                    <button type="submit" className="w-full bg-lotusDark text-white py-3 rounded font-bold hover:bg-gray-800">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;