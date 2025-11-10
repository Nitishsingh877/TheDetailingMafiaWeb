import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus, Eye, EyeOff } from 'lucide-react';
import axios from '../../api/axiosInstance';
import '../../styles/SignUp.css';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

interface LoginProps {
  onLogin: () => void;
}

const SignUp: React.FC<LoginProps> = ({ onLogin }) => {
  const [userRole, setUserRole] = useState<'CUSTOMER' | 'WASHER'>('CUSTOMER');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await axios.post('http://localhost:8080/api/users/signUp', {
        ...formData,
        userRole,
      });
      console.log('Signup response:', response.data);

      if (!response.data?.token) {
        toast.error("Signup failed: No token received.");
        return;
      }

      const token = response.data.token;
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('token', token);
      toast.success("Signup successful");
      onLogin();
      navigate('/profile');

    } catch (error: any) {
      if (error.response || error.response.status === 400 || error.response.status === 500) {
        toast.error(error.response.data);
      } else {
        console.error('Error during sign-up:', error);
        toast.error("Signup failed, try again later");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-background">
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
      >
        <motion.div
          className="form-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="form-icon">
            <UserPlus size={32} />
          </div>
          <h2>Create Account</h2>
          <p>Join our car detailing community</p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="input-group modern">
            <div className="input-icon">
              <User size={20} />
            </div>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group modern">
            <div className="input-icon">
              <Mail size={20} />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group modern">
            <div className="input-icon">
              <Lock size={20} />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* <div className="role-selection">
            <label className="role-label">Role:</label>
            <div className="role-buttons modern">
              <motion.button
                type="button"
                className={`role-btn ${userRole === 'CUSTOMER' ? 'active' : ''}`}
                onClick={() => setUserRole('CUSTOMER')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <User size={18} />
                Customer
              </motion.button>
              <motion.button
                type="button"
                className={`role-btn ${userRole === 'WASHER' ? 'active' : ''}`}
                onClick={() => setUserRole('WASHER')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <UserPlus size={18} />
                Washer
              </motion.button>
            </div>
          </div> */}

          <motion.button
            type="submit"
            className="submit-button modern"
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <div className="loading-spinner"></div>
            ) : (
              <>
                <UserPlus size={20} />
                Create Account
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
          <p>Already have an account? <a href="/login">Sign in</a></p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SignUp;