import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Shield, Camera, Upload } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { mediaService } from '../../api/MediaService';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImageUpdate?: (imageUrl: string) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, onImageUpdate }) => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchProfile();
    }
  }, [isOpen]);

  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get('/profile');
      console.log(response);
      
      const profileData = response.data;
      setProfile(profileData);
      
      // Load profile image
      try {
        const imageResponse = await fetch(`http://localhost:8080/api/media/entity/${profileData.email}`);
        
        if (imageResponse.ok) {
          const images = await imageResponse.json();
          if (images && images.length > 0) {
            const profileImages = images.filter((img: any) => img.entityType === 'PROFILE');
            if (profileImages.length > 0) {
              profileData.profileImage = `http://localhost:8080/api/media/display/${profileImages[0].id}`;
              setProfile({...profileData});
            }
          }
        }
      } catch (error) {
        console.error('Error loading profile image:', error);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fileId = await mediaService.uploadProfileImage(file);
      const imageUrl = mediaService.getImageUrl(fileId);
      setProfile({ ...profile, profileImage: imageUrl });
      onImageUpdate?.(imageUrl);
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            marginTop:'20rem',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            backdropFilter: 'blur(4px)',
            padding: '1rem'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '80vh',
              overflowY: 'auto',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 25px 80px rgba(0, 0, 0, 0.3)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#1a202c' }}>Profile</h2>
              <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', color: '#718096' }}>
                <X size={20} />
              </button>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
            ) : profile ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                  <div style={{ position: 'relative', display: 'inline-block' }}>
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: profile.profileImage ? 'transparent' : 'linear-gradient(135deg, #667eea, #764ba2)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1rem',
                      color: 'white',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: '2px solid #e2e8f0'
                    }}>
                      {profile.profileImage ? (
                        <img 
                          src={profile.profileImage} 
                          alt="Profile" 
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                      ) : (
                        <User size={32} />
                      )}
                    </div>
                    <label style={{
                      position: 'absolute',
                      bottom: '8px',
                      right: '8px',
                      width: '24px',
                      height: '24px',
                      background: '#667eea',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: 'white',
                      border: '2px solid white'
                    }}>
                      {uploading ? (
                        <div style={{ width: '12px', height: '12px', border: '2px solid white', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                      ) : (
                        <Camera size={12} />
                      )}
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                        disabled={uploading}
                      />
                    </label>
                  </div>
                  <h3 style={{ margin: 0, color: '#1a202c' }}>{profile.name}</h3>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '12px' }}>
                  <Mail size={20} style={{ color: '#667eea' }} />
                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#718096', fontWeight: '600' }}>EMAIL</label>
                    <p style={{ margin: 0, color: '#1a202c', fontWeight: '500' }}>{profile.email}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '12px' }}>
                  <Phone size={20} style={{ color: '#667eea' }} />
                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#718096', fontWeight: '600' }}>PHONE</label>
                    <p style={{ margin: 0, color: '#1a202c', fontWeight: '500' }}>{profile.phone_number || 'Not provided'}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '12px' }}>
                  <Shield size={20} style={{ color: '#667eea' }} />
                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#718096', fontWeight: '600',gap:"1rem" }}>ROLE</label>
                    <span style={{
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.875rem',
                      fontWeight: '600'
                    }}>
                      {profile.userRole}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p style={{ textAlign: 'center', color: '#718096' }}>Failed to load profile</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProfileModal;