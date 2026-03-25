import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useState,
} from "react";

interface AuthContextType {
  token: string | null;
  //   user: UserProfileDTO | null;
  signIn: (token: string) => void;
  logout: () => void;
  isLoading: boolean;
}

let logoutFn: () => void;

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );
  //   const [user, setUser] = useState<UserProfileDTO | null>(null);
  const [isLoading, _setIsLoading] = useState<boolean>(false);

  const signIn = async (token: string) => {
    localStorage.setItem("token", token);
    setToken(token);
  };

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken(null);
    // setUser(null);
  }, []);

  logoutFn = logout;

  //   const fetchUserProfile = useCallback(async () => {
  //     if (!token) return;

  //     try {
  //       setIsLoading(true);
  //       const response = (await LauderhillAPI.get("/users/profile", {
  //         headers: { Authorization: `Bearer ${token}` },
  //       })) as UserProfileDTO;

  //       if (response.role === "user") {
  //         logout();
  //         return Toast.fire({
  //           icon: "error",
  //           text: "Unauthorize access",
  //         });
  //       }

  //       setUser(response);
  //     } catch (error: unknown) {
  //       if (error instanceof AxiosError) {
  //         Toast.fire({
  //           icon: "error",
  //           text: error.response?.data,
  //         });
  //       } else if (error instanceof Error) {
  //         return Toast.fire({
  //           icon: "error",
  //           text: error.message,
  //         });
  //       }
  //       logout();
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   }, [token, logout]);

  //   useEffect(() => {
  //     fetchUserProfile();
  //   }, [fetchUserProfile]);

  return (
    <AuthContext.Provider value={{ token, signIn, logout, isLoading }}>
      {/* {isLoading ? <UIPageLoading /> : children} */}
      {children}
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
