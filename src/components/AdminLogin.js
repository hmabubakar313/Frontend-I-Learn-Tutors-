import { AlertTriangle, ArrowLeft, Lock, Shield, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (field, value) => {
    setCredentials((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${BACKEND_URL}/admin/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      const result = await response.json();

      if (result.success) {
        // Store admin token
        localStorage.setItem("adminToken", result.data.token);
        localStorage.setItem("adminUser", JSON.stringify(result.data.admin));

        // Navigate to admin dashboard
        navigate("/admin/tutors");
      } else {
        setError(result.error || "Invalid admin credentials");
      }
    } catch (error) {
      console.error("Admin login error:", error);
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-gray-900 to-black flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>

          <h1 className="text-3xl font-bold text-white mb-2">Admin Access</h1>
          <p className="text-gray-300">I Learn Tutors Management Portal</p>

          <div className="flex justify-center mt-4">
            <Badge className="bg-red-600 text-white border-red-500">
              <Lock className="w-3 h-3 mr-1" />
              Restricted Access
            </Badge>
          </div>
        </div>

        {/* Security Warning */}
        <div className="bg-red-950 border border-red-800 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <AlertTriangle className="w-5 h-5 text-red-400 mr-3 mt-0.5" />
            <div>
              <h3 className="text-red-200 font-medium text-sm mb-1">
                Authorized Personnel Only
              </h3>
              <p className="text-red-300 text-xs">
                This portal contains confidential tutor applications and
                sensitive documents. Unauthorized access is strictly prohibited
                and monitored.
              </p>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white text-center flex items-center justify-center">
              <User className="w-5 h-5 mr-2" />
              Admin Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-username"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Admin Username
                </label>
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) =>
                    handleInputChange("username", e.target.value)
                  }
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter admin username"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Admin Password
                </label>
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter admin password"
                  required
                />
              </div>

              {error && (
                <div className="bg-red-900 border border-red-700 rounded-lg p-3">
                  <p className="text-red-200 text-sm flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    {error}
                  </p>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Authenticating...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Shield className="w-4 h-4 mr-2" />
                    Secure Login
                  </div>
                )}
              </Button>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-700">
              <p className="text-xs text-gray-400 text-center">
                All login attempts are logged and monitored for security
                purposes.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Demo Credentials for Testing */}
        <div className="mt-6 bg-blue-950 border border-blue-800 rounded-lg p-4">
          <h3 className="text-blue-200 font-medium text-sm mb-2">
            Demo Access (Testing Only):
          </h3>
          <div className="text-blue-300 text-xs space-y-1">
            <p>
              <strong>Username:</strong> admin
            </p>
            <p>
              <strong>Password:</strong> ILearnAdmin2025!
            </p>
          </div>
          <p className="text-blue-400 text-xs mt-2">
            ⚠️ Change these credentials in production!
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
