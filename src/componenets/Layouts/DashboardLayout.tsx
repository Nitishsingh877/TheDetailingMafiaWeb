import React, {useEffect,useState} from 'react';
import {jwtDecode} from 'jwt-decode';
import { CustomerSidebar } from '@/components/ui/customer-sidebar';
import { WasherSidebar } from '@/components/ui/washer-sidebar';

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<string>("");

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("invalid");
      return;
    }
    const decoded: any = jwtDecode(token);
    const role = decoded.role || decoded.roles[0];
    setRole(role);
  }, [])

  if (role === 'CUSTOMER') {
    return <CustomerSidebar>{children}</CustomerSidebar>;
  }

  if (role === 'WASHER') {
    return <WasherSidebar>{children}</WasherSidebar>;
  }

  return <div>{children}</div>;
};

export default DashboardLayout;