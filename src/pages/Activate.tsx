import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Activate: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    const activateAccount = async () => {
      try {
        await axios.get(`http://localhost:3000/api/auth/activate/${token}`);
        toast.success('Account activated successfully. You can now log in.');
        navigate('/login');
      } catch (err: any) {
        toast.error(err.response?.data?.message || 'Activation failed');
      }
    };
    if (token) activateAccount();
  }, [token, navigate]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <p>Activating your account...</p>
    </div>
  );
};

export default Activate;