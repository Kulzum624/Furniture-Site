import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const getUserFromLocalStorage = () => {
  return JSON.parse(localStorage.getItem('user')) || null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getUserFromLocalStorage());

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const loginUser = (userData) => setUser(userData);
  const logoutUser = () => setUser(null);

  // Theme logic can also live here
  const themes = { winter: 'winter', dracula: 'dracula' };
  const getThemeFromLocalStorage = () => {
    return localStorage.getItem('theme') || themes.winter;
  };

  const [theme, setTheme] = useState(getThemeFromLocalStorage());

  const toggleTheme = () => {
    const newTheme = theme === themes.winter ? themes.dracula : themes.winter;
    setTheme(newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser, theme, toggleTheme }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
