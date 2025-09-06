import React, { useState, useMemo } from 'react';
import { orders } from '../../constants';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { Order } from '../../types';

type Status = 'All' | 'Pending' | 'Shipped' | 'Delivered';

const AdminOrdersPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<Status>('All');
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 10;

    const filteredOrders = useMemo(() => {
        return orders
            .filter(o => 
                o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                o.customerName.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .filter(o => statusFilter === 'All' || o.status === statusFilter);
    }, [searchTerm, statusFilter]);

    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    const paginatedOrders = filteredOrders.slice((currentPage - 1) * ordersPerPage, currentPage * ordersPerPage);

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">Orders</h1>
                <p className="mt-1 text-gray-600 dark:text-dark-text-secondary">Manage your customer orders.</p>
            </div>

            <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
                <div className="p-4 flex flex-col md:flex-row gap-4 justify-between items-center border-b dark:border-dark-border">
                    <div className="relative w-full md:w-auto">
                        <FeatherIcon name="search" className="w-4 h-4 absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by Order ID or Customer..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="pl-9 pr-4 py-2 w-full md:w-64 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        {(['All', 'Pending', 'Shipped', 'Delivered'] as Status[]).map(status => (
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
                                <th scope="col" className="px-6 py-3">Order ID</th>
                                <th scope="col" className="px-6 py-3">Customer</th>
                                <th scope="col" className="px-6 py-3">Date</th>
                                <th scope="col" className="px-6 py-3">Total</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedOrders.map((order: Order) => (
                                <tr key={order.id} className="bg-white dark:bg-dark-surface border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-dark-text-primary">{order.id}</td>
                                    <td className="px-6 py-4">{order.customerName}</td>
                                    <td className="px-6 py-4">{order.date}</td>
                                    <td className="px-6 py-4">${order.total.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                            order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                                            order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                            'bg-yellow-100 text-yellow-800'
                                        }`}>{order.status}</span>
                                    </td>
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
                        Showing {Math.min(((currentPage - 1) * ordersPerPage) + 1, filteredOrders.length)}-
                        {Math.min(currentPage * ordersPerPage, filteredOrders.length)} of {filteredOrders.length}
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

export default AdminOrdersPage;
