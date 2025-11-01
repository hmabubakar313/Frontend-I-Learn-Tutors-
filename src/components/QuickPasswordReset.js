import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../services/api";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const QuickPasswordReset = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resetResult, setResetResult] = useState("");
  const [tempPassword, setTempPassword] = useState("");

  const handleReset = async () => {
    if (!email) {
      setResetResult("Please enter your email address");
      return;
    }

    setIsLoading(true);
    setResetResult("");

    try {
      const response = await fetch(`${BACKEND_URL}/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          user_type: "student",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const password = data.temporary_password || data.new_password;
        setTempPassword(password);
        setResetResult("SUCCESS! Your temporary password has been generated.");
      } else {
        setResetResult(`Error: ${data.detail || "Reset failed"}`);
      }
    } catch (error) {
      setResetResult(`Connection error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-900">
            Quick Password Reset
          </CardTitle>
          <p className="text-gray-600">
            Get your unique temporary password instantly
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full"
            />
          </div>

          <Button
            onClick={handleReset}
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isLoading ? "Generating Password..." : "Get Reset Password"}
          </Button>

          {resetResult && (
            <div
              className={`p-4 rounded-lg ${
                resetResult.includes("SUCCESS")
                  ? "bg-green-50 border border-green-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              <p
                className={`font-medium ${
                  resetResult.includes("SUCCESS")
                    ? "text-green-800"
                    : "text-red-800"
                }`}
              >
                {resetResult}
              </p>
            </div>
          )}

          {tempPassword && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-800 mb-2">
                Your Temporary Password:
              </h3>
              <div className="bg-white border rounded p-3 text-center">
                <code className="text-lg font-mono text-blue-900 font-bold">
                  {tempPassword}
                </code>
              </div>
              <p className="text-blue-700 text-sm mt-2">
                ✅ Copy this password and use it to login immediately!
              </p>
              <div className="mt-3 space-y-2">
                <Button
                  onClick={() => navigate("/auth/student")}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  Go to Login Page
                </Button>
                <Button
                  onClick={() => navigator.clipboard.writeText(tempPassword)}
                  variant="outline"
                  className="w-full"
                >
                  📋 Copy Password
                </Button>
              </div>
            </div>
          )}

          <div className="text-center">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuickPasswordReset;
