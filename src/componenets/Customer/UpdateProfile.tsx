import  { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import DashboardLayout from '../../componenets/Layouts/DashboardLayout';
import '../../styles/UpdateProfile.css';
import { toast } from 'react-toastify';


const UpdateProfile = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get('/profile');
        console.log(response);
        
        setProfile(response.data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    fetchProfile();
  }, []);


  const handleChange = (e:any) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put('/update/profile', profile);
      toast.success("Updated Successfully")
      
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error("Failed to update profile")
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="update-profile-container">
        <h2>Update Profile</h2>
        <form className="update-profile-form" onSubmit={handleSubmit}>
          <label>
            Name:
            <input type="text" name="name" value={profile.name} onChange={handleChange}  />
          </label>
          <label>
            Email:
            <input type="email" name="email" value={profile.email} readOnly  />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default UpdateProfile;
