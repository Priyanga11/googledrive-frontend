import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) =>{
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3000/api/auth/login', {email,password});
            localStorage.setItem('token', res.data.token);
            toast.success('Login successful');
            navigate('/dashboard');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Login failed');
        }
    }
    
  return (
    <div className='flex justify-center items-center h-screen bg-gray-100'>
        <form onSubmit={handleSubmit} className='bg-white p-6 rounded shadow-md w-80'>
            <h2 className='text-2xl mb-4 text-center'>Login</h2>
            <input className='block w-full mb-4 p-2 border rounded' type='email' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} required/>
            <input className='block w-full mb-4 p-2 border rounded' type='password' placeholder='Password' value={password} onChange={e=>setPassword(e.target.value)} required/>
            <button type='submit' className='bg-blue-500 text-white w-full p-2 rounded hover:bg-blue-600'>Login</button>
            <p className='mt-4 text-center'>
                <Link to='/forgot-password' className='text-blue-500 hover:underline'>Forgot Password?</Link>
            </p>
            <p className='mt-2 text-center'>
                Don't have an account? <Link to='/register' className='text-blue-500 hover:underline'>Register</Link>
            </p>
        </form> 
    </div>
  )
}

export default Login
