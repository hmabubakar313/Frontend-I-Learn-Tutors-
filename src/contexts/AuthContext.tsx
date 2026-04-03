import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import ILearnApi from "@/api/ILearnApi";
import PageLoading from "@/components/new/Loading/PageLoading";

interface AuthContextType {
  token: string | null;
  user: UserProfileDTO | null;
  signIn: (token: string, user: UserProfileDTO, tokenType?: string) => void;
  logout: () => void;
  isLoading: boolean;
}

export interface UserProfileDTO {
  id: string;
  name: string;
  email: string;
  userType: string;
  user_type: string;
  collection: string;
  subscription_tier: string;
  subscription_status: string;
  trial_expired: boolean;
  trial_ends: string;
  created_at: string;
  password_is_temporary: boolean;
  status?: string;
  verification_status?: string;
  parent_id?: string;
  profile?: {
    parent_id?: string;
  };
}

let logoutFn: () => void;

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );
  const [user, setUser] = useState<UserProfileDTO | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const signIn = async (
    token: string,
    user: UserProfileDTO,
    tokenType = "Bearer",
  ) => {
    localStorage.setItem("token", token);
    localStorage.setItem("token_type", tokenType);

    setToken(token);
    setUser(user);
  };

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("token_type");
    setToken(null);
    setUser(null);
  }, []);

  logoutFn = logout;

  const fetchUserProfile = useCallback(async () => {
    if (!token) return setIsLoading(false);

    try {
      setIsLoading(true);
      const tokenType = localStorage.getItem("token_type") || "Bearer";
      const response = (await ILearnApi.get("/auth/profile", {
        headers: { Authorization: `${tokenType} ${token}` },
      })) as { user: UserProfileDTO };

      setUser(response.user);
    } catch {
      logout();
    } finally {
      setIsLoading(false);
    }
  }, [token, logout]);

  useEffect(() => {
    fetchUserProfile();
  }, [fetchUserProfile]);

  return (
    <AuthContext.Provider value={{ token, user, signIn, logout, isLoading }}>
      {isLoading ? <PageLoading /> : children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

export { logoutFn as logout };
