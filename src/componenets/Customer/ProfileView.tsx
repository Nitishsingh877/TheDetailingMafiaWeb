import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Shield, Edit3, Save, X } from "lucide-react";
import DashboardLayout from "../Layouts/DashboardLayout";
import axios from "../../api/axiosInstance"; 
import "../../styles/ProfileView.css";
import { toast } from "react-toastify";
import { ImageUpload } from "../Media/ImageUpload";
import { mediaService } from "../../api/MediaService";

interface UserProfile {
  name: string;
  email: string;
  userRole: string;
  phone?: string;
  profileImageId?: string;
}

const ProfileView: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get("/profile"); 
        setUser(response.data);
        setEditForm({ name: response.data.name, phone: response.data.phone || "" });
        if (response.data.profileImageId) {
          setProfileImage(mediaService.getImageUrl(response.data.profileImageId));
        }
      } catch (err) {
        console.error("Profile fetch failed:", err);
        setError("Could not load profile. Please try again later.");
      }
    };
    fetchProfile();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm({ name: user?.name || "", phone: user?.phone || "" });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await axios.put('/update/profile', editForm);
      setUser(prev => prev ? { ...prev, ...editForm } : null);
      setIsEditing(false);
      toast.success("Profile updated successfully");
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleProfileImageUpload = async (file: File) => {
    try {
      const fileId = await mediaService.uploadProfileImage(file);
      const imageUrl = mediaService.getImageUrl(fileId);
      setProfileImage(imageUrl);
      toast.success("Profile image updated successfully");
    } catch (error) {
      console.error('Error uploading profile image:', error);
      toast.error("Failed to upload profile image");
    }
  };

  if (error) {
    return (
      <DashboardLayout>
        <div className="error-container">
          <p className="error-message">{error}</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!user) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading profile...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="profile-container">
        <motion.div 
          className="profile-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>My Profile</h1>
          <p>View your account information</p>
        </motion.div>

        <div className="profile-main">
          <motion.div 
            className="profile-card modern"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
          <div className="profile-avatar">
            <ImageUpload
              onUpload={handleProfileImageUpload}
              currentImage={profileImage}
              type="profile"
              className="avatar-upload"
            />
            <div className="avatar-badge">
              <Shield size={16} />
            </div>
          </div>

          <div className="profile-content">
            {!isEditing ? (
              <div className="profile-info">
                <div className="info-item">
                  <User size={20} className="info-icon" />
                  <div>
                    <label>Full Name</label>
                    <p>{user.name}</p>
                  </div>
                </div>

                <div className="info-item">
                  <Mail size={20} className="info-icon" />
                  <div>
                    <label>Email Address</label>
                    <p>{user.email}</p>
                  </div>
                </div>

                <div className="info-item">
                  <Shield size={20} className="info-icon" />
                  <div>
                    <label>Account Type</label>
                    <p className="role-badge">{user.userRole}</p>
                  </div>
                </div>

                {user.phone && (
                  <div className="info-item">
                    <div className="info-icon">📱</div>
                    <div>
                      <label>Phone Number</label>
                      <p>{user.phone}</p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="edit-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="disabled-input"
                  />
                  <small>Email cannot be changed</small>
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
            )}

            <div className="profile-actions">
              {!isEditing ? (
                <motion.button 
                  className="edit-btn"
                  onClick={handleEdit}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Edit3 size={18} />
                  Edit Profile
                </motion.button>
              ) : (
                <div className="edit-actions">
                  <motion.button 
                    className="save-btn"
                    onClick={handleSave}
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {loading ? (
                      <div className="btn-spinner"></div>
                    ) : (
                      <>
                        <Save size={18} />
                        Save Changes
                      </>
                    )}
                  </motion.button>
                  <motion.button 
                    className="cancel-btn"
                    onClick={handleCancel}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <X size={18} />
                    Cancel
                  </motion.button>
                </div>
              )}
            </div>
          </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProfileView;