import { createContext, useState } from "react";

// create context
export const AuthContext = createContext(null);

// provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // login
  const login = (userData, token) => {
  localStorage.setItem("token", token);
  setUser(userData);
};


  // logout function
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
