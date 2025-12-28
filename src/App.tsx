import  { useState, useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import IPOListing from './components/IPOListing';
import LoginForm from './components/LoginForm';

interface User {
  email: string;
  name: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing user session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('ipoUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('ipoUser');
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('ipoUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ipoUser');
  };

  const handleSkipLogin = () => {
    setUser({ email: 'guest@example.com', name: 'Guest User' });
  };

  if (isLoading) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      {user ? (
        <IPOListing user={user} onLogout={handleLogout} />
      ) : (
        <LoginForm onLogin={handleLogin} onSkipLogin={handleSkipLogin} />
      )}
    </ThemeProvider>
  );
}

export default App;