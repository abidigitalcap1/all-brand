import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../../App';
import FeatherIcon from './FeatherIcon';

interface AdminHeaderProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ toggleSidebar, isSidebarOpen }) => {
  const { logout } = useAppContext();
  const navigate = useNavigate();
  const [isProfileOpen, setProfileOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white dark:bg-dark-surface shadow-sm h-16 flex items-center justify-between px-4 sm:px-6 flex-shrink-0 z-30 border-b dark:border-dark-border">
      <div className="flex items-center">
        <button onClick={toggleSidebar} className="lg:hidden text-gray-500 dark:text-dark-text-secondary hover:text-gray-700 dark:hover:text-dark-text-primary mr-4">
          <FeatherIcon name={isSidebarOpen ? "x" : "menu"} />
        </button>
        <div className="relative hidden md:block">
           <FeatherIcon name="search" className="w-4 h-4 absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 w-64 bg-gray-100 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-dark-text-primary"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="text-gray-500 dark:text-dark-text-secondary hover:text-gray-700 dark:hover:text-dark-text-primary relative">
          <FeatherIcon name="bell" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="relative">
          <button onClick={() => setProfileOpen(!isProfileOpen)} className="flex items-center space-x-2">
            <img src="https://i.pravatar.cc/40?u=admin" alt="Admin" className="w-8 h-8 rounded-full" />
            <span className="hidden sm:inline text-sm font-medium text-gray-700 dark:text-dark-text-primary">Admin</span>
            <FeatherIcon name="chevron-down" className="w-4 h-4 text-gray-400" />
          </button>
          
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-surface rounded-md shadow-lg py-1 z-50 border dark:border-dark-border">
              <Link to="/admin/profile" className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-dark-text-primary hover:bg-gray-100 dark:hover:bg-gray-700">
                <FeatherIcon name="user" className="mr-2" /> My Profile
              </Link>
              <button
                onClick={toggleTheme}
                className="w-full flex items-center px-4 py-2 text-sm text-gray-700 dark:text-dark-text-primary hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <FeatherIcon name={theme === 'light' ? 'moon' : 'sun'} className="mr-2" />
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </button>
              <div className="border-t border-gray-200 dark:border-dark-border my-1"></div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <FeatherIcon name="log-out" className="mr-2" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;