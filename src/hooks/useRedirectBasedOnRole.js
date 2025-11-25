import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export const useRedirectBasedOnRole = () => {
  const { user, isSignedIn, isLoaded } = useUser(); // <-- Use isLoaded!
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoaded) {
      setIsLoading(true);
      return;
    }

    const redirect = async () => {
      if (!isSignedIn || !user) {
        setIsLoading(false);
        return;
      }

      try {
        const waitingUser = await api.waitingList.getWaitingListUser();
        const userType = waitingUser.exists ? waitingUser.userType : null;

        if (user.publicMetadata?.role) {
          if (user.publicMetadata?.role === "admin") {
            navigate(`/admin/dashboard`);
          } else {
            navigate(`/dashboard`);
          }
        } else {
          if (userType === "student") {
            navigate("/apply-student");
          } else if (userType === "tutor") {
            navigate("/apply-tutor");
          } else if (userType === "parent") {
            navigate("/parent/");
          }
        }
      } catch {
        return;
      } finally {
        setIsLoading(false);
      }
    };

    redirect();
  }, [isLoaded, isSignedIn, user, navigate]);

  return { isLoading };
};
