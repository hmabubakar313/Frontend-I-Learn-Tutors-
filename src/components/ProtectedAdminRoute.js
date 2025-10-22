import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from './ui/card';
import { 
  Shield, 
  AlertTriangle, 
  Loader
} from 'lucide-react';
import { BACKEND_URL } from '../services/api';

const ProtectedAdminRoute = ({ children }) => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [adminInfo, setAdminInfo] = useState(null);

  useEffect(() => {
    verifyAdminAccess();
  }, []);

  const verifyAdminAccess = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      
      if (!token) {
        setIsLoading(false);
        navigate('/admin/login');
        return;
      }
      
      const response = await fetch(`${BACKEND_URL}/admin/auth/verify`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setIsAuthenticated(true);
          setAdminInfo(result.data.admin);
        } else {
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminUser');
          navigate('/admin/login');
        }
      } else {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login');
      }
    } catch (error) {
      console.error('Admin verification error:', error);
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      navigate('/admin/login');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="text-center py-12">
            <Loader className="w-8 h-8 text-blue-600 mx-auto mb-4 animate-spin" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Verifying Admin Access
            </h3>
            <p className="text-gray-500">
              Please wait while we verify your credentials...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center">
        <Card className="w-96 border-red-200">
          <CardContent className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-red-900 mb-2">
              Access Denied
            </h3>
            <p className="text-red-700 mb-4">
              You do not have permission to access this area.
            </p>
            <button
              onClick={() => navigate('/admin/login')}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Admin Login
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      {/* Admin Header */}
      <div className="bg-red-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <Shield className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">
              Admin Portal - {adminInfo?.name || 'Administrator'}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-xs bg-red-700 px-2 py-1 rounded">
              {adminInfo?.role || 'Admin'}
            </span>
            <button
              onClick={() => {
                localStorage.removeItem('adminToken');
                localStorage.removeItem('adminUser');
                navigate('/admin/login');
              }}
              className="text-xs hover:underline"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
      
      {/* Protected Content */}
      {children}
    </div>
  );
};

export default ProtectedAdminRoute;