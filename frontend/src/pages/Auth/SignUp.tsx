import React, { useState } from 'react';
import { User, Mail, Lock, UserPlus, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { registerUser, loginUser } from '../../services/api';

export const SignUp = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    try {
        await registerUser({
            username: formData.name,
            email: formData.email,
            password: formData.password,
            phoneNumber: '000000000', // Default or add a field
            role: 'ROLE_USER'
        });

        const user = await loginUser({ email: formData.email, password: formData.password });
        login(user);
        navigate('/');
    } catch (err: any) {
        setError(err.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-gray-100 w-full max-w-md relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-0"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-tr-full -z-0"></div>

        <div className="relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex bg-primary/10 p-3 rounded-2xl text-primary mb-4">
              <UserPlus className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create Account</h1>
            <p className="text-gray-500 mt-2">Join CraveBite and start ordering</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="p-3 bg-red-50 text-red-500 rounded-lg text-sm">{error}</div>}
            <Input 
              leftIcon={<User className="w-5 h-5" />}
              label="Full Name"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <Input 
              leftIcon={<Mail className="w-5 h-5" />}
              label="Email Address"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            
            <Input 
              leftIcon={<Lock className="w-5 h-5" />}
              label="Password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <Input 
              leftIcon={<Lock className="w-5 h-5" />}
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <Button type="submit" fullWidth size="lg" className="mt-8 shadow-primary/25 shadow-lg">
              Create Account <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/signin" className="font-bold text-primary hover:text-primary-hover transition-colors">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
