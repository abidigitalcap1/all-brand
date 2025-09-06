import React from 'react';
import { navigationMenus } from '../../constants';
import FeatherIcon from '../../components/admin/FeatherIcon';

const AdminNavigationPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary mb-6">Navigation</h1>
      
      <div className="space-y-8">
        {navigationMenus.map(menu => (
            <div key={menu.id} className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
                <div className="p-4 flex justify-between items-center border-b dark:border-dark-border">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary">{menu.title}</h2>
                    <button className="text-sm font-medium text-blue-600 hover:text-blue-800">Edit Menu</button>
                </div>
                <ul className="divide-y dark:divide-dark-border">
                    {menu.links.map(link => (
                        <li key={link.id} className="px-6 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-dark-bg">
                           <div>
                             <p className="font-medium text-gray-700 dark:text-dark-text-primary">{link.title}</p>
                             <p className="text-xs text-gray-500 dark:text-dark-text-secondary">{link.url}</p>
                           </div>
                           <button className="text-gray-400 hover:text-gray-600">
                                <FeatherIcon name="more-vertical" className="w-5 h-5"/>
                           </button>
                        </li>
                    ))}
                </ul>
                <div className="p-4 bg-gray-50 dark:bg-dark-bg border-t dark:border-dark-border">
                    <button className="text-sm font-medium text-blue-600 hover:text-blue-800">Add menu item</button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AdminNavigationPage;
