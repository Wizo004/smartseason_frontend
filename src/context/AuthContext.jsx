import { createContext, useContext, useState } from "react";
import { api } from "../api/client"; // 👈 ADD THIS

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // 🔥 ADD REGISTER FUNCTION
  const register = async (full_name, email, password, role) => {
    const data = await api.register({
      full_name,
      email,
      password,
      role,
    });

    setUser(data.user || data); // depending on backend response
    return data.user || data;
  };

  return (
    <AuthContext.Provider value={{ user, setUser, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
