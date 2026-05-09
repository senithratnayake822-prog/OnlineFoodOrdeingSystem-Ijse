import React, { useState } from 'react';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../services/api';

export const SignIn = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const user = await loginUser({ email, password });
        login(user); // Pass user data to the context
        navigate('/');
    } catch (err: any) {
        setError(err.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-gray-100 w-full max-w-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-0"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-tr-full -z-0"></div>

        <div className="relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex bg-primary/10 p-3 rounded-2xl text-primary mb-4">
              <LogIn className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Welcome Back</h1>
            <p className="text-gray-500 mt-2">Sign in to your CraveBite account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="p-3 bg-red-50 text-red-500 rounded-lg text-sm">{error}</div>}
            <Input 
              leftIcon={<Mail className="w-5 h-5" />}
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            
            <div>
              <Input 
                leftIcon={<Lock className="w-5 h-5" />}
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className="flex justify-end mt-2">
                <a href="#" className="text-sm font-medium text-primary hover:text-primary-hover transition-colors">
                  Forgot password?
                </a>
              </div>
            </div>

            <Button type="submit" fullWidth size="lg" className="mt-6 shadow-primary/25 shadow-lg">
              Sign In <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-primary hover:text-primary-hover transition-colors">
              Sign up now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
