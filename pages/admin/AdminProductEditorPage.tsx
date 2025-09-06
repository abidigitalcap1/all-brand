import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { Product } from '../../types';
import { useAppContext } from '../../App';

const AdminProductEditorPage: React.FC = () => {
    const { productId } = useParams<{ productId: string }>();
    const navigate = useNavigate();
    const { products, categories, deleteProduct } = useAppContext();
    const isEditing = Boolean(productId);

    const [product, setProduct] = useState<Partial<Product>>({
        name: '',
        description: '',
        price: 0,
        stock: 0,
        categoryId: categories[0]?.id || 1,
        status: 'Draft',
        imageUrl: '',
        images: [],
    });

    useEffect(() => {
        if (isEditing) {
            const existingProduct = products.find(p => p.id === parseInt(productId!));
            if (existingProduct) {
                setProduct(existingProduct);
            }
        }
    }, [productId, isEditing, products]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleNumericChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: Number(value) }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Saving product:", product);
        alert('Product saved successfully! (Simulation: Data not persisted)');
        navigate('/admin/products');
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            if (product.id) {
                deleteProduct(product.id);
                alert('Product deleted successfully!');
                navigate('/admin/products');
            }
        }
    };

    const inputClass = "mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary";
    const selectClass = "mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-dark-border focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary";

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">
                        {isEditing ? `Edit Product` : 'Create New Product'}
                    </h1>
                     <Link to="/admin/products" className="text-sm text-blue-600 hover:underline flex items-center mt-1">
                        <FeatherIcon name="arrow-left" className="w-4 h-4 mr-1" />
                        Back to Products
                    </Link>
                </div>
                <button 
                    type="submit"
                    className="flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
                >
                    Save Product
                </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Main Details */}
                    <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg p-6">
                        <div className="space-y-4">
                             <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Product Name</label>
                                <input type="text" id="name" name="name" value={product.name} onChange={handleChange} className={inputClass} />
                            </div>
                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Description</label>
                                <textarea id="description" name="description" rows={5} value={product.description} onChange={handleChange} className={inputClass}></textarea>
                            </div>
                        </div>
                    </div>

                    {/* Images */}
                    <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Images</h3>
                        <div>
                            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Main Image URL</label>
                            <input type="text" id="imageUrl" name="imageUrl" value={product.imageUrl} onChange={handleChange} className={inputClass} />
                        </div>
                         {product.imageUrl && <img src={product.imageUrl} alt="Main preview" className="mt-2 h-24 w-24 object-cover rounded-md border dark:border-dark-border" />}
                    </div>

                    {/* Pricing & Inventory */}
                    <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Pricing & Inventory</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Price</label>
                                <input type="number" id="price" name="price" value={product.price} onChange={handleNumericChange} step="0.01" className={inputClass} />
                            </div>
                            <div>
                                <label htmlFor="stock" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Stock Quantity</label>
                                <input type="number" id="stock" name="stock" value={product.stock} onChange={handleNumericChange} className={inputClass} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Organization</h3>
                        <div>
                             <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Status</label>
                             <select id="status" name="status" value={product.status} onChange={handleChange} className={selectClass}>
                                <option value="Active">Active</option>
                                <option value="Draft">Draft</option>
                            </select>
                        </div>
                        <div className="mt-4">
                            <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Category</label>
                             <select id="categoryId" name="categoryId" value={product.categoryId} onChange={handleNumericChange} className={selectClass}>
                                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                            </select>
                        </div>
                    </div>
                     {isEditing && (
                        <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg p-6">
                           <button 
                                type="button"
                                onClick={handleDelete}
                                className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            >
                                <FeatherIcon name="trash-2" className="w-5 h-5 mr-2" />
                                Delete Product
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </form>
    );
};

export default AdminProductEditorPage;