import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../types';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { useAppContext } from '../../App';

const AdminCategoriesPage: React.FC = () => {
    const { categories, products, deleteCategory } = useAppContext();

    const getProductCount = (categoryId: number) => {
        return products.filter(p => p.categoryId === categoryId).length;
    }

    const handleDelete = (categoryId: number) => {
        if (window.confirm('Are you sure you want to delete this category? This might affect products using it.')) {
            deleteCategory(categoryId);
        }
    };

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">Categories</h1>
          <p className="mt-1 text-gray-600 dark:text-dark-text-secondary">Manage your product categories.</p>
        </div>
        <Link 
          to="/admin/categories/new"
          className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
        >
          <FeatherIcon name="plus" className="w-5 h-5 mr-2" />
          Add Category
        </Link>
      </div>

      <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-dark-text-secondary">
            <thead className="text-xs text-gray-700 dark:text-dark-text-secondary uppercase bg-gray-50 dark:bg-dark-bg">
              <tr>
                <th scope="col" className="px-6 py-3">Category Name</th>
                <th scope="col" className="px-6 py-3">Slug</th>
                <th scope="col" className="px-6 py-3 text-right">Product Count</th>
                <th scope="col" className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category: Category) => (
                <tr key={category.id} className="bg-white dark:bg-dark-surface border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-dark-text-primary whitespace-nowrap">
                    {category.name}
                  </th>
                  <td className="px-6 py-4 font-mono text-xs">{category.slug}</td>
                   <td className="px-6 py-4 text-right">{getProductCount(category.id)}</td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <Link to={`/admin/categories/edit/${category.id}`} className="font-medium text-blue-600 hover:underline mr-4">Edit</Link>
                    <button onClick={() => handleDelete(category.id)} className="font-medium text-red-600 hover:underline">Delete</button>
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

export default AdminCategoriesPage;