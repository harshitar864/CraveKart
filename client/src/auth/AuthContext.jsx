import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./context.js";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);

  const login = useCallback((email, password) => {
    if (!email?.trim() || !password) {
      throw new Error("Enter an email address and password to continue.");
    }
    const normalizedEmail = email.trim().toLowerCase();
    const name = normalizedEmail === "harshita.demo@example.com"
      ? "Harshita Sharma"
      : normalizedEmail.split("@")[0]
        .split(/[._-]/)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
    const user = {
      id: `demo-${normalizedEmail}`,
      name,
      email: normalizedEmail,
      phone: normalizedEmail === "harshita.demo@example.com" ? "+91 98765 43210" : "",
    };
    setSession({ user });
    return user;
  }, []);

  const signup = useCallback((details) => {
    const user = {
      id: `demo-${details.email.trim().toLowerCase()}`,
      name: details.name.trim(),
      email: details.email.trim().toLowerCase(),
      phone: details.phone.trim(),
    };
    setSession({ user });
    return user;
  }, []);

  const logout = useCallback(() => setSession(null), []);
  const value = useMemo(() => ({
    token: null,
    user: session?.user ?? null,
    login,
    signup,
    logout,
  }), [session, login, signup, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
