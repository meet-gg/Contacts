import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (await login(email, password)) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="bg-white p-12 rounded-lg shadow-sm w-full max-w-md border border-border">
        <h2 className="text-center mb-8 text-base text-text-muted">
          Sign in to your account to continue
        </h2>
        
        <form onSubmit={handleSubmit}>
          <Input
            label="Email Address*"
            type="email"
            placeholder="Enter your email id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <Input
            label="Password*"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex justify-center mt-6">
            <button type="submit" className="px-4 py-2 rounded-lg font-medium bg-primary text-white w-[120px]">Sign in</button>
          </div>
        </form>

        <div className="text-center mt-6">
          <span className="text-text-muted text-sm">Not a member? </span>
          <Link to="/signup" className="text-sm text-primary">
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
