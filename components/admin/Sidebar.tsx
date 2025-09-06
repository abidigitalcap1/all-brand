import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import FeatherIcon from './FeatherIcon';

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: 'home' },
  {
    label: 'Catalog',
    icon: 'shopping-bag',
    children: [
      { to: '/admin/products', label: 'Products' },
      { to: '/admin/categories', label: 'Categories' },
    ]
  },
  { to: '/admin/orders', label: 'Orders', icon: 'package' },
  { to: '/admin/customers', label: 'Customers', icon: 'users' },
  { to: '/admin/analytics', label: 'Analytics', icon: 'bar-chart-2' },
  {
    label: 'Online Store',
    icon: 'layout',
    children: [
      { to: '/admin/content', label: 'Pages' },
      { to: '/admin/navigation', label: 'Navigation' },
      { to: '/admin/design/slider', label: 'Homepage Slider' },
    ]
  },
  {
    label: 'Marketing',
    icon: 'share-2',
    children: [
      { to: '/admin/marketing', label: 'Discounts' },
      { to: '/admin/settings', label: 'SEO' }, // Points to settings SEO tab
    ]
  },
];

const settingsNav = [
  { to: '/admin/settings', label: 'Settings', icon: 'settings' },
  { to: '/admin/users', label: 'Users & Roles', icon: 'shield' },
];

const NavItem: React.FC<{ item: any, isCollapsed: boolean }> = ({ item, isCollapsed }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const hasChildren = item.children && item.children.length > 0;

  useEffect(() => {
    // Auto-open parent if a child route is active
    if (hasChildren && item.children.some(child => location.pathname.startsWith(child.to))) {
        setIsOpen(true);
    }
  }, [location.pathname, hasChildren, item.children]);


  const baseLinkClasses = "flex items-center p-2.5 rounded-lg transition-colors duration-200 w-full text-left";
  const inactiveLinkClasses = "text-gray-600 dark:text-dark-text-secondary hover:bg-gray-100 dark:hover:bg-dark-bg";
  const activeLinkClasses = "bg-blue-500 text-white font-semibold shadow-sm";

  if (hasChildren) {
    return (
      <li>
        <button onClick={() => setIsOpen(!isOpen)} className={`${baseLinkClasses} ${inactiveLinkClasses}`}>
          <FeatherIcon name={item.icon} className="w-5 h-5 mr-3 flex-shrink-0" />
          {!isCollapsed && <span className="flex-1">{item.label}</span>}
          {!isCollapsed && <FeatherIcon name={isOpen ? 'chevron-down' : 'chevron-right'} className="w-4 h-4" />}
        </button>
        {isOpen && !isCollapsed && (
          <ul className="pl-8 mt-1 space-y-1">
            {item.children.map(child => (
               <li key={child.to + child.label}>
                <NavLink
                    to={child.to}
                    className={({ isActive }) => 
                        `block p-2 text-sm rounded-md ${isActive ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-gray-500 dark:text-dark-text-secondary hover:text-gray-800 dark:hover:text-dark-text-primary'}`
                    }
                >
                    {child.label}
                </NavLink>
               </li>
            ))}
          </ul>
        )}
      </li>
    );
  }

  return (
    <li>
      <NavLink
        to={item.to}
        end={item.to === '/admin/dashboard'} // Ensure only dashboard is exact match
        className={({ isActive }) =>
          `${baseLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`
        }
      >
        <FeatherIcon name={item.icon} className={`w-5 h-5 ${isCollapsed ? '' : 'mr-3'} flex-shrink-0`} />
        {!isCollapsed && item.label}
      </NavLink>
    </li>
  );
};


interface SidebarProps {
  isSidebarOpen: boolean;
  isSidebarCollapsed: boolean;
  toggleSidebarCollapse: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, isSidebarCollapsed, toggleSidebarCollapse }) => {

  return (
    <aside className={`bg-white dark:bg-dark-surface flex-shrink-0 border-r dark:border-dark-border transition-all duration-300 ease-in-out fixed inset-y-0 left-0 z-40 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} ${isSidebarCollapsed ? 'w-20' : 'w-64'}`}>
      <div className={`flex items-center justify-between h-16 border-b dark:border-dark-border ${isSidebarCollapsed ? 'px-6' : 'px-4'}`}>
        {!isSidebarCollapsed && (
          <Link to="/" className="flex items-center space-x-2 text-xl font-serif tracking-widest text-gray-800 dark:text-dark-text-primary">
            <span className="text-blue-600"><FeatherIcon name="shopping-bag" /></span>
            <span>AllBrandSale</span>
          </Link>
        )}
        <button onClick={toggleSidebarCollapse} className="hidden lg:block text-gray-500 hover:text-gray-800 dark:hover:text-dark-text-primary">
            <FeatherIcon name={isSidebarCollapsed ? 'chevrons-right' : 'chevrons-left'} />
        </button>
      </div>
      <nav className={`p-4 h-[calc(100vh-64px)] flex flex-col justify-between overflow-y-auto ${isSidebarCollapsed && 'items-center'}`}>
        <ul className="space-y-2">
          {navItems.map((item, index) => (
            <NavItem key={index} item={item} isCollapsed={isSidebarCollapsed} />
          ))}
        </ul>
        <ul className="space-y-2 border-t dark:border-dark-border pt-4">
           {settingsNav.map((item, index) => (
            <NavItem key={index} item={item} isCollapsed={isSidebarCollapsed} />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;