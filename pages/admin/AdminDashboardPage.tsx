import React from 'react';
import { Link } from 'react-router-dom';
import { products, orders } from '../../constants';
import FeatherIcon from '../../components/admin/FeatherIcon';

const StatCard = ({ title, value, icon, color }) => (
    <div className="bg-white dark:bg-dark-surface p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center">
            <div className={`p-3 rounded-full ${color}`}>
                {icon}
            </div>
            <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-dark-text-secondary">{title}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-dark-text-primary">{value}</p>
            </div>
        </div>
    </div>
);

const OrderRow = ({ order }) => (
    <tr className="hover:bg-gray-50 dark:hover:bg-dark-bg">
        <td className="p-3 text-sm font-medium text-gray-700 dark:text-dark-text-primary">{order.id}</td>
        <td className="p-3 text-sm text-gray-600 dark:text-dark-text-secondary">{order.customerName}</td>
        <td className="p-3 text-sm text-gray-600 dark:text-dark-text-secondary">${order.total.toFixed(2)}</td>
        <td className="p-3">
             <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                'bg-yellow-100 text-yellow-800'
            }`}>{order.status}</span>
        </td>
    </tr>
);

const LowStockProductRow = ({ product }) => (
     <tr className="hover:bg-gray-50 dark:hover:bg-dark-bg">
        <td className="p-3 text-sm font-medium text-gray-700 dark:text-dark-text-primary">{product.name}</td>
        <td className="p-3 text-sm">
             <span className={`font-bold ${product.stock === 0 ? 'text-red-500' : 'text-yellow-500'}`}>{product.stock}</span>
        </td>
    </tr>
)

const AdminDashboardPage: React.FC = () => {
    const totalProducts = products.length;
    const lowStockProducts = products.filter(p => p.stock < 10);

    const stats = [
        { title: 'Total Sales', value: '$12,450', icon: <FeatherIcon name="dollar-sign" className="w-6 h-6 text-green-600" />, color: 'bg-green-100', link: '/admin/analytics' },
        { title: 'Total Orders', value: orders.length, icon: <FeatherIcon name="package" className="w-6 h-6 text-blue-600" />, color: 'bg-blue-100', link: '/admin/orders' },
        { title: 'Total Products', value: totalProducts, icon: <FeatherIcon name="shopping-bag" className="w-6 h-6 text-yellow-600" />, color: 'bg-yellow-100', link: '/admin/products' },
        { title: 'Low Stock', value: lowStockProducts.length, icon: <FeatherIcon name="alert-triangle" className="w-6 h-6 text-red-600" />, color: 'bg-red-100', link: '/admin/products' },
    ];

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">Dashboard</h1>
                <p className="mt-1 text-gray-600 dark:text-dark-text-secondary">Welcome back, Admin! Here's your store's snapshot.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map(stat => (
                    <Link to={stat.link} key={stat.title}>
                        <StatCard {...stat} />
                    </Link>
                ))}
            </div>
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white dark:bg-dark-surface p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Recent Orders</h3>
                     <div className="overflow-x-auto">
                        <table className="w-full">
                           <thead>
                            <tr className="text-left text-xs text-gray-500 dark:text-dark-text-secondary uppercase border-b dark:border-dark-border">
                                <th className="p-3">Order ID</th>
                                <th className="p-3">Customer</th>
                                <th className="p-3">Total</th>
                                <th className="p-3">Status</th>
                            </tr>
                           </thead>
                           <tbody className="divide-y dark:divide-dark-border">
                            {orders.slice(0, 5).map(order => <OrderRow key={order.id} order={order} />)}
                           </tbody>
                        </table>
                    </div>
                </div>
                <div className="bg-white dark:bg-dark-surface p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Low Stock Alerts</h3>
                     <div className="overflow-x-auto">
                        <table className="w-full">
                           <thead>
                            <tr className="text-left text-xs text-gray-500 dark:text-dark-text-secondary uppercase border-b dark:border-dark-border">
                                <th className="p-3">Product</th>
                                <th className="p-3">Stock</th>
                            </tr>
                           </thead>
                           <tbody className="divide-y dark:divide-dark-border">
                            {lowStockProducts.map(p => <LowStockProductRow key={p.id} product={p} />)}
                           </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardPage;