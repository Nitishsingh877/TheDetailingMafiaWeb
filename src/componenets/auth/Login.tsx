import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, LogIn } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../../styles/SignUp.css';
import { toast } from 'react-toastify';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({onLogin}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await axios.post('http://localhost:8080/api/users/login', formData);
      console.log('Login response:', response);
      const token = response.data.token;

      if (!token) {
        toast.error("Login failed: No token received.");
        return;
      }


      localStorage.setItem('token', token);
      localStorage.setItem('email', response.data.user.email);
      sessionStorage.setItem('userName', response.data.user.name);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      onLogin();
      //toast.success("Login Successful");
      navigate('/profile');
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.message || 'Login failed. Please check your credentials.');
      } else {
        console.error('Login error:', error);
        toast.error('Login failed due to a network error.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-background" aria-hidden="true">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
      
      <motion.div 
        className="form-container modern"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        role="main"
      >
        <motion.div 
          className="form-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="form-icon" aria-hidden="true">
            <LogIn size={32} />
          </div>
          <h1 className="text-2xl font-bold">Welcome Back</h1>
          <p>Sign in to your account</p>
        </motion.div>

        <motion.form 
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          aria-label="Login form"
        >
          <div className="input-group modern">
            <div className="input-icon" aria-hidden="true">
              <Mail size={20} />
            </div>
            <label htmlFor="email" className="sr-only">Email address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              aria-required="true"
              autoComplete="email"
            />
          </div>

          <div className="input-group modern">
            <div className="input-icon" aria-hidden="true">
              <Lock size={20} />
            </div>
            <label htmlFor="password" className="sr-only">Password</label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              aria-required="true"
              autoComplete="current-password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
            </button>
          </div>

          <motion.button 
            type="submit" 
            className="submit-button modern"
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-busy={isLoading}
          >
            {isLoading ? (
              <>
                <div className="loading-spinner" aria-hidden="true"></div>
                <span className="sr-only">Signing in...</span>
              </>
            ) : (
              <>
                <LogIn size={20} aria-hidden="true" />
                Sign In
              </>
            )}
          </motion.button>
        </motion.form>

        <motion.div 
          className="form-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p>Don't have an account? <a href="/signup" className="underline hover:text-primary">Sign up</a></p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;