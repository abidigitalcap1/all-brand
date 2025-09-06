import React from 'react';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { AdminUser } from '../../types';
import { useAppContext } from '../../App';

const AdminUsersPage: React.FC = () => {
  const { adminUsers, deleteUser } = useAppContext();

  const handleDelete = (userId: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(userId);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">Users & Roles</h1>
          <p className="mt-1 text-gray-600 dark:text-dark-text-secondary">Manage admin access to your store.</p>
        </div>
        <button className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium">
          <FeatherIcon name="plus" className="w-5 h-5 mr-2" />
          Add User
        </button>
      </div>

      <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-dark-text-secondary">
            <thead className="text-xs text-gray-700 dark:text-dark-text-secondary uppercase bg-gray-50 dark:bg-dark-bg">
              <tr>
                <th scope="col" className="px-6 py-3">User</th>
                <th scope="col" className="px-6 py-3">Email</th>
                <th scope="col" className="px-6 py-3">Role</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {adminUsers.map((user: AdminUser) => (
                <tr key={user.id} className="bg-white dark:bg-dark-surface border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-dark-text-primary">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">{user.role}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{user.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <button className="font-medium text-blue-600 hover:underline mr-4">Edit</button>
                    <button onClick={() => handleDelete(user.id)} className="font-medium text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsersPage;