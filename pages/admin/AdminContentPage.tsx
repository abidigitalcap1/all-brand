import React from 'react';
import { Link } from 'react-router-dom';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { Page } from '../../types';
import { useAppContext } from '../../App';

const AdminContentPage: React.FC = () => {
  const { pages, deletePage } = useAppContext();

  const handleDelete = (pageId: number) => {
    if (window.confirm('Are you sure you want to delete this page?')) {
      deletePage(pageId);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">Pages</h1>
          <p className="mt-1 text-gray-600 dark:text-dark-text-secondary">Manage your store's static pages.</p>
        </div>
        <Link 
          to="/admin/content/new"
          className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
        >
          <FeatherIcon name="plus" className="w-5 h-5 mr-2" />
          Add Page
        </Link>
      </div>

      <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-dark-text-secondary">
            <thead className="text-xs text-gray-700 dark:text-dark-text-secondary uppercase bg-gray-50 dark:bg-dark-bg">
              <tr>
                <th scope="col" className="px-6 py-3">Title</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page: Page) => (
                <tr key={page.id} className="bg-white dark:bg-dark-surface border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-dark-text-primary whitespace-nowrap">
                    {page.title}
                  </th>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${page.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{page.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <Link to={`/admin/content/edit/${page.id}`} className="font-medium text-blue-600 hover:underline mr-4">Edit</Link>
                    <button onClick={() => handleDelete(page.id)} className="font-medium text-red-600 hover:underline">Delete</button>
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

export default AdminContentPage;