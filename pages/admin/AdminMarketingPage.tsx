import React, { useState, useMemo } from 'react';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { Discount } from '../../types';
import { useAppContext } from '../../App';

type Status = 'All' | 'Active' | 'Expired';

const AdminMarketingPage: React.FC = () => {
    const { discounts, deleteDiscount } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<Status>('All');
    
    const handleDelete = (discountId: number) => {
      if (window.confirm('Are you sure you want to delete this discount code?')) {
        deleteDiscount(discountId);
      }
    };

    const filteredDiscounts = useMemo(() => {
        return discounts
            .filter(d => d.code.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(d => statusFilter === 'All' || d.status === statusFilter);
    }, [discounts, searchTerm, statusFilter]);

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">Discounts</h1>
          <p className="mt-1 text-gray-600 dark:text-dark-text-secondary">Create and manage discount codes.</p>
        </div>
        <button className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium">
          <FeatherIcon name="plus" className="w-5 h-5 mr-2" />
          Create Discount
        </button>
      </div>

      <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
        <div className="p-4 flex flex-col md:flex-row gap-4 justify-between items-center border-b dark:border-dark-border">
          <div className="relative w-full md:w-auto">
            <FeatherIcon name="search" className="w-4 h-4 absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search discount codes..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 w-full md:w-64 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            {(['All', 'Active', 'Expired'] as Status[]).map(status => (
              <button 
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-sm rounded-md font-medium ${statusFilter === status ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-dark-bg text-gray-700 dark:text-dark-text-secondary hover:bg-gray-300 dark:hover:bg-gray-700'}`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-dark-text-secondary">
            <thead className="text-xs text-gray-700 dark:text-dark-text-secondary uppercase bg-gray-50 dark:bg-dark-bg">
              <tr>
                <th scope="col" className="px-6 py-3">Code</th>
                <th scope="col" className="px-6 py-3">Type</th>
                <th scope="col" className="px-6 py-3">Value</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3">Uses</th>
                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {filteredDiscounts.map((discount: Discount) => (
                <tr key={discount.id} className="bg-white dark:bg-dark-surface border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg">
                  <td className="px-6 py-4 font-mono text-sm text-gray-900 dark:text-dark-text-primary">{discount.code}</td>
                  <td className="px-6 py-4">{discount.type}</td>
                  <td className="px-6 py-4">{discount.type === 'Percentage' ? `${discount.value}%` : `$${discount.value.toFixed(2)}`}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${discount.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{discount.status}</span>
                  </td>
                  <td className="px-6 py-4">{discount.uses}</td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <button className="font-medium text-blue-600 hover:underline mr-4">Edit</button>
                    <button onClick={() => handleDelete(discount.id)} className="font-medium text-red-600 hover:underline">Delete</button>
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

export default AdminMarketingPage;