import { useUser } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { AlertTriangle, Lock } from 'lucide-react';
import { Button } from './ui/button';

const AdminProtectedRoute = ({ children }) => {
  const { user } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#e4edf1] to-[#f0f7fa] dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden"
        >
          <div className="bg-red-100 dark:bg-red-900/30 p-6 flex flex-col items-center">
            <div className="relative mb-4">
              <div className="absolute inset-0 bg-red-200 dark:bg-red-800 rounded-full blur-md opacity-75 animate-pulse"></div>
              <Lock className="h-16 w-16 text-red-600 dark:text-red-400 relative z-10" />
            </div>
            <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-2">
              Admin Access Required
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-300">
              You don't have permission to view this page
            </p>
          </div>

          <div className="p-6">
            <div className="flex items-start mb-6">
              <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
              <p className="text-sm text-gray-600 dark:text-gray-300">
                This dashboard is restricted to administrators only. Please contact your system administrator if you believe this is an error.
              </p>
            </div>

            <div className="space-y-4">
              <Button
                asChild
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg"
              >
                <a href="/">
                  Return to Homepage
                </a>
              </Button>
              
              <Button
                variant="outline"
                asChild
                className="w-full border-blue-500 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700"
              >
                <a href="/contact">
                  Contact Support
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }


  return children;
};

export default AdminProtectedRoute;
