import { useUser } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import api from "../services/api";

export const useRedirectBasedOnRole = () => {
  const { user, isSignedIn } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const redirect = async () => {
      if (!isSignedIn || !user) return;
      const waitingUser = await api.waitingList.getWaitingListUser();
      // console.log("Waiting List User:", waitingUser);
      const userType = waitingUser.exists ? waitingUser.userType : null;

      if (user.publicMetadata?.role) {
        // Role exists → redirect to respective dashboard
        // navigate(`/${user.publicMetadata?.role}/dashboard`);

        if (user.publicMetadata?.role === "admin") {
          navigate(`/admin/dashboard`);
          return;
        }
        navigate(`/dashboard`);
      } else {
        // No role found → force to signup page
        try {
          if (userType === "student") {
            navigate("/apply-student");
          } else if (userType === "tutor") {
            navigate("/apply-tutor");
          } else if (userType === "parent") {
            navigate("/parent/");
          } else {
            navigate("/signup");
          }
        } catch (err) {
          navigate("/signup");
        }
      }
    };
    redirect();
  }, [isSignedIn, user, navigate]);
};
