import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { useAppContext } from '../../App';

const AdminProductsPage: React.FC = () => {
    const { products, deleteProduct, categories } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 10;

    const handleDelete = (productId: number) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(productId);
        }
    };

    const filteredProducts = useMemo(() => {
        return products
            .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(p => statusFilter === 'All' || p.status === statusFilter);
    }, [products, searchTerm, statusFilter]);

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const paginatedProducts = filteredProducts.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage);

    const getCategoryName = (categoryId: number) => {
        return categories.find(c => c.id === categoryId)?.name || 'N/A';
    };

    return (
        <div>
            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">Products</h1>
                    <p className="mt-1 text-gray-600 dark:text-dark-text-secondary">Manage your store's products.</p>
                </div>
                <Link 
                  to="/admin/products/new"
                  className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
                >
                    <FeatherIcon name="plus" className="w-5 h-5 mr-2" />
                    Add Product
                </Link>
            </div>

            <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
                <div className="p-4 flex flex-col md:flex-row gap-4 justify-between items-center border-b dark:border-dark-border">
                    <div className="relative w-full md:w-auto">
                        <FeatherIcon name="search" className="w-4 h-4 absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="pl-9 pr-4 py-2 w-full md:w-64 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        {['All', 'Active', 'Draft'].map(status => (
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
                                <th scope="col" className="px-6 py-3">Product</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                                <th scope="col" className="px-6 py-3">Stock</th>
                                <th scope="col" className="px-6 py-3">Price</th>
                                <th scope="col" className="px-6 py-3">Category</th>
                                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedProducts.map((product: Product) => (
                                <tr key={product.id} className="bg-white dark:bg-dark-surface border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-dark-text-primary whitespace-nowrap">
                                        <div className="flex items-center">
                                            <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-cover rounded mr-4"/>
                                            <span>{product.name}</span>
                                        </div>
                                    </th>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${product.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{product.status}</span>
                                    </td>
                                    <td className="px-6 py-4">{product.stock}</td>
                                    <td className="px-6 py-4">${product.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">{getCategoryName(product.categoryId)}</td>
                                    <td className="px-6 py-4 text-right whitespace-nowrap">
                                        <Link to={`/admin/products/edit/${product.id}`} className="font-medium text-blue-600 hover:underline mr-4">Edit</Link>
                                        <button onClick={() => handleDelete(product.id)} className="font-medium text-red-600 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 flex flex-col md:flex-row justify-between items-center border-t dark:border-dark-border">
                    <span className="text-sm text-gray-700 dark:text-dark-text-secondary mb-2 md:mb-0">
                        Showing {((currentPage - 1) * productsPerPage) + 1}-
                        {Math.min(currentPage * productsPerPage, filteredProducts.length)} of {filteredProducts.length}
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

export default AdminProductsPage;