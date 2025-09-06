import React from 'react';
import FeatherIcon from '../../components/admin/FeatherIcon';
import SalesChart from '../../components/admin/SalesChart';
import { products, orders, salesData } from '../../constants';

const StatCard = ({ title, value, change, changeType }) => (
    <div className="bg-white dark:bg-dark-surface p-5 rounded-lg shadow-sm">
        <p className="text-sm font-medium text-gray-500 dark:text-dark-text-secondary">{title}</p>
        <div className="flex items-baseline mt-1">
            <p className="text-2xl font-bold text-gray-800 dark:text-dark-text-primary">{value}</p>
            <span className={`ml-2 text-sm font-semibold ${changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                {change}
            </span>
        </div>
    </div>
);

const AdminAnalyticsPage: React.FC = () => {
    // Dummy data for analytics
    const topProducts = products.slice(0, 3).map(p => ({...p, sales: Math.floor(Math.random() * 100)}));

    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary mb-6">Analytics</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Revenue" value="$12,450" change="+12.5%" changeType="increase" />
                <StatCard title="Total Orders" value={orders.length} change="-2.1%" changeType="decrease" />
                <StatCard title="Sessions" value="8,123" change="+5.8%" changeType="increase" />
                <StatCard title="Conversion Rate" value="3.45%" change="+0.2%" changeType="increase" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white dark:bg-dark-surface p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Sales Over Time</h3>
                    <div className="h-80">
                      <SalesChart data={salesData} />
                    </div>
                </div>
                <div className="bg-white dark:bg-dark-surface p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Top Selling Products</h3>
                    <ul className="space-y-4">
                        {topProducts.map(product => (
                            <li key={product.id} className="flex items-center">
                                <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-cover rounded mr-4" />
                                <div className="flex-1">
                                    <p className="font-medium text-sm text-gray-800 dark:text-dark-text-primary">{product.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-dark-text-secondary">{product.sales} sales</p>
                                </div>
                                <p className="font-semibold text-sm text-gray-700 dark:text-dark-text-primary">${(product.price * product.sales).toFixed(2)}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AdminAnalyticsPage;