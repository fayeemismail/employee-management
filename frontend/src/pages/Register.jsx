import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/api';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role] = useState('employee')
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const navigate = useNavigate();
    
    const handleSubmit = async(e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if(!name || !email || !password) {
            return setError("All fields are required");
        };

        try {
            const res = await API.post('/auth/register', { name, email, password, role });
            setSuccess('Account created successfully');
            setTimeout(() => navigate('/login'), 1000);
        } catch (error) {
            setError(error.response?.data?.message || "Registration failed");
        }
    }


    return (
        <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
            <h2 className="text-xl mb-4 font-semibold">Create an Account</h2>

            {error && <div className="text-red-600 mb-2">{error}</div>}
            {success && <div className="text-green-600 mb-2">{success}</div>}

            <form onSubmit={handleSubmit} className="space-y-3">
                <input
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 border rounded"
                />

                <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 border rounded"
                />

                <input
                    type="password"
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2 border rounded"
                />

                <button type="submit" className="w-full p-2 bg-blue-600 text-white rounded">
                    Register
                </button>
            </form>

            <div className="mt-3 text-sm text-center">
                Already have an account?{" "}
                <Link className="text-blue-600 underline" to="/login">
                    Login
                </Link>
            </div>
        </div>
    );
}

export default Register