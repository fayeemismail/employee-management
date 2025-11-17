import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState(null);
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post("/auth/login", { email, password });
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            if (res.data.user.role === "admin") navigate("/admin");
            else navigate("/employee");
        } catch (err) {
            setErr(err.response?.data?.message || "Login failed");
        }
    };
    return (
        <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
            <div>
                <h2 className="text-xl mb-4 text-black">Login</h2>
                {err && <div className="text-red-600 mb-2">{err}</div>}
                <form onSubmit={submit} className="space-y-3">
                    <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border rounded" />
                    <button type="submit" className="w-full p-2 bg-blue-600 text-white rounded">Login</button>
                </form>
            </div>
            <div className='flex items-center justify-center mt-3'>
                <p>Don't Have any account? <span className='text-blue-500 cursor-pointer' onClick={() => navigate('/register')}>Signup now</span></p>
            </div>
        </div>
    );
}

export default Login