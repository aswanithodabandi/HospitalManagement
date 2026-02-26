import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  const register = (name, email, password) => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (exists) {
      alert("User already exists!");
      return false;
    }

    users.push({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password.trim(),
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful! Please login.");
    return true;
  };

  const login = (email, password) => {
    if (user) {
      alert(`Already logged in as ${user.name}`);
      return false;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) =>
        u.email === email.trim().toLowerCase() &&
        u.password === password.trim()
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      return true;
    }

    alert("Invalid email or password");
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};