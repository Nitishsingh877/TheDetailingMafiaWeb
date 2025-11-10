import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, LogOut, User, Settings, ChevronDown } from 'lucide-react';
import '../../styles/Navbar.css';
import { gsap } from 'gsap';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import navImg from '../../assets/logo.jpg';
import ProfileModal from '../Modals/ProfileModal';
import SettingsModal from '../Modals/SettingsModal';

interface AuthNavbarProps {
  onLogout: () => void;
}

const AuthNavbar: React.FC<AuthNavbarProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userRole, setUserRole] = useState<string>('CUSTOMER');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [profileImage, setProfileImage] = useState<string>('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        setUserRole(decoded.role || 'CUSTOMER');
        loadProfileImage();
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    }
  }, []);

  const loadProfileImage = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/users/profile', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.ok) {
        const profile = await response.json();
        // Try to get profile image from media service
        try {
          const imageResponse = await fetch(`http://localhost:8080/api/media/entity/${profile.email}`);
          
          if (imageResponse.ok) {
            const images = await imageResponse.json();
            if (images && images.length > 0) {
              const profileImages = images.filter((img: any) => img.entityType === 'PROFILE');
              if (profileImages.length > 0) {
                setProfileImage(`http://localhost:8080/api/media/display/${profileImages[0].id}`);
              }
            }
          }
        } catch (error) {
          console.error('Error loading profile image:', error);
        }
      }
    } catch (error) {
      console.error('Error loading profile image:', error);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isProfileOpen) {
        setIsProfileOpen(false);
      }
    };
    
    if (isProfileOpen) {
      document.addEventListener('click', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isProfileOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const buttons = document.querySelectorAll('.nav-button');
    buttons.forEach(button => {
      button.addEventListener('mouseenter', () => {
        gsap.to(button, {
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out',
        });
      });
      button.addEventListener('mouseleave', () => {
        gsap.to(button, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.in',
        });
      });
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    sessionStorage.removeItem('userName');
    localStorage.removeItem('hasSeenWasherPrompt')
    onLogout();
    navigate('/login');
  };

  return (
    <header className="w-full z-40 fixed top-0 left-0 bg-background/80 backdrop-blur-md border-b">
      <div className="container relative mx-auto min-h-20 flex gap-4 flex-row lg:grid lg:grid-cols-3 items-center">
        <div className="justify-start items-center gap-4 lg:flex hidden flex-row">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
            About Us
          </Link>
        </div>
        
        <div className="flex lg:justify-center">
          <Link to="/" className="font-semibold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Detailing Mafia
          </Link>
        </div>

        <div className="flex justify-end w-full gap-4">
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button 
              className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setIsProfileOpen(!isProfileOpen);
              }}
            >
              {profileImage ? (
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <User size={20} />
              )}
              <ChevronDown size={16} />
            </button>
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-background/95 backdrop-blur-md border rounded-md shadow-lg py-1 z-50">
                <Link to={userRole === 'WASHER' ? '/dashboard/washer' : '/dashboard/customer'} className="flex items-center gap-2 px-4 py-2 hover:bg-accent transition-colors">
                  <User size={16} />
                  <span>Dashboard</span>
                </Link>
                <button 
                  onClick={() => {
                    setShowProfileModal(true);
                    setIsProfileOpen(false);
                  }} 
                  className="flex items-center gap-2 px-4 py-2 hover:bg-accent transition-colors w-full text-left"
                >
                  <User size={16} />
                  <span>Profile</span>
                </button>
                <button 
                  onClick={() => {
                    setShowSettingsModal(true);
                    setIsProfileOpen(false);
                  }} 
                  className="flex items-center gap-2 px-4 py-2 hover:bg-accent transition-colors w-full text-left"
                >
                  <Settings size={16} />
                  <span>Settings</span>
                </button>
                <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 hover:bg-destructive hover:text-destructive-foreground transition-colors w-full text-left">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex w-12 shrink lg:hidden items-end justify-end">
          <button className="p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          {isMenuOpen && (
            <div className="absolute top-20 border-t flex flex-col w-full right-0 bg-background/95 backdrop-blur-md shadow-lg py-4 container gap-4">
              <Link to="/" className="text-lg hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link to="/about" className="text-lg hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                About Us
              </Link>
              <Link to={userRole === 'WASHER' ? '/dashboard/washer' : '/dashboard/customer'} className="text-lg hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Dashboard
              </Link>
              <button onClick={handleLogout} className="text-lg hover:text-destructive transition-colors text-left">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
      
      <ProfileModal 
        isOpen={showProfileModal} 
        onClose={() => setShowProfileModal(false)}
        onImageUpdate={(imageUrl: string) => setProfileImage(imageUrl)}
      />
      <SettingsModal 
        isOpen={showSettingsModal} 
        onClose={() => setShowSettingsModal(false)} 
      />
    </header>
  );
};

export default AuthNavbar;