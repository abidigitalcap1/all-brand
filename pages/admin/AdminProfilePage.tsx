import React, { useState } from 'react';
import FeatherIcon from '../../components/admin/FeatherIcon';

const AdminProfilePage: React.FC = () => {
    const [user, setUser] = useState({
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'Admin'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUser(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Profile updated successfully! (Simulation)');
    };

    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary mb-6">My Profile</h1>
            
            <form onSubmit={handleSubmit}>
                <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg">
                    <div className="p-6 space-y-6">
                        <div className="flex items-center space-x-4">
                            <img src="https://i.pravatar.cc/80?u=admin" alt="Admin" className="w-20 h-20 rounded-full" />
                            <div>
                                <h2 className="text-xl font-bold text-gray-800 dark:text-dark-text-primary">{user.name}</h2>
                                <p className="text-sm text-gray-500 dark:text-dark-text-secondary">{user.role}</p>
                            </div>
                        </div>
                        
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={user.name}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-dark-bg border border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={user.email}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-dark-bg border border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            />
                        </div>

                         <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">New Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Leave blank to keep current password"
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-dark-bg border border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            />
                        </div>
                    </div>
                    <div className="bg-gray-50 dark:bg-dark-bg px-6 py-4 text-right rounded-b-lg">
                        <button
                            type="submit"
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-sm text-sm"
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AdminProfilePage;