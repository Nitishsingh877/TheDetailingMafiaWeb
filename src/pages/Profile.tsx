import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode';

const Profile = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const decoded: any = jwtDecode(token);
    console.log(decoded);
    
    const role = decoded.role || decoded.roles[0];
    console.log(role);
     // adjust depending on your JWT

    if (role === 'CUSTOMER') {
      navigate('/dashboard/customer');
    } else if (role === 'WASHER') {
      navigate('/dashboard/washer');
    } else {
      navigate('/');
    }
  }, []);

  return null;
};

export default Profile;
