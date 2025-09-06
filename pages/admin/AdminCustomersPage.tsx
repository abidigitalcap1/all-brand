import React, { useState, useMemo } from 'react';
import { customers } from '../../constants';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { Customer } from '../../types';

const AdminCustomersPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const customersPerPage = 10;

    const filteredCustomers = useMemo(() => {
        return customers.filter(c =>
            c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const totalPages = Math.ceil(filteredCustomers.length / customersPerPage);
    const paginatedCustomers = filteredCustomers.slice((currentPage - 1) * customersPerPage, currentPage * customersPerPage);

    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary mb-6">Customers</h1>

            <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
                <div className="p-4 border-b dark:border-dark-border">
                    <div className="relative w-full md:w-auto">
                        <FeatherIcon name="search" className="w-4 h-4 absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by Name or Email..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="pl-9 pr-4 py-2 w-full md:w-64 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-dark-text-secondary">
                        <thead className="text-xs text-gray-700 dark:text-dark-text-secondary uppercase bg-gray-50 dark:bg-dark-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3">Customer</th>
                                <th scope="col" className="px-6 py-3">Email</th>
                                <th scope="col" className="px-6 py-3">Total Spent</th>
                                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedCustomers.map((customer: Customer) => (
                                <tr key={customer.id} className="bg-white dark:bg-dark-surface border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-dark-text-primary">{customer.name}</td>
                                    <td className="px-6 py-4">{customer.email}</td>
                                    <td className="px-6 py-4">${customer.totalSpent.toFixed(2)}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="font-medium text-blue-600 hover:underline">View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                 <div className="p-4 flex flex-col md:flex-row justify-between items-center border-t dark:border-dark-border">
                    <span className="text-sm text-gray-700 dark:text-dark-text-secondary mb-2 md:mb-0">
                        Showing {Math.min(((currentPage - 1) * customersPerPage) + 1, filteredCustomers.length)}-
                        {Math.min(currentPage * customersPerPage, filteredCustomers.length)} of {filteredCustomers.length}
                    </span>
                    <div className="inline-flex items-center -space-x-px">
                        <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 disabled:opacity-50">Prev</button>
                        <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 disabled:opacity-50">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminCustomersPage;
