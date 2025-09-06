import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { Category } from '../../types';
import { useAppContext } from '../../App';

const AdminCategoryEditorPage: React.FC = () => {
    const { categoryId } = useParams<{ categoryId: string }>();
    const navigate = useNavigate();
    const { categories, addCategory, updateCategory } = useAppContext();
    const isEditing = Boolean(categoryId);

    const [category, setCategory] = useState<Partial<Category>>({
        name: '',
        slug: '',
    });

    useEffect(() => {
        if (isEditing) {
            const existingCategory = categories.find(c => c.id === parseInt(categoryId!));
            if (existingCategory) {
                setCategory(existingCategory);
            }
        }
    }, [categoryId, isEditing, categories]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        let newSlug = category.slug;
        // Auto-generate slug only when creating a new category and editing the name field
        if (name === 'name' && !category.id) {
             newSlug = value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        }
        setCategory(prev => ({ 
            ...prev, 
            [name]: value, 
            // Only update slug if it was auto-generated
            ...(name === 'name' && !category.id && { slug: newSlug })
        }));
    };
    
     const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        const newSlug = value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        setCategory(prev => ({...prev, slug: newSlug}));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!category.name || !category.slug) {
            alert('Please fill out all fields.');
            return;
        }

        if (isEditing) {
            updateCategory(category as Category);
            alert('Category updated successfully!');
        } else {
            addCategory({ name: category.name, slug: category.slug });
            alert('Category created successfully!');
        }
        
        navigate('/admin/categories');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">
                        {isEditing ? `Edit Category` : 'Create New Category'}
                    </h1>
                     <Link to="/admin/categories" className="text-sm text-blue-600 hover:underline flex items-center mt-1">
                        <FeatherIcon name="arrow-left" className="w-4 h-4 mr-1" />
                        Back to Categories
                    </Link>
                </div>
                <button 
                    type="submit"
                    className="flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
                >
                    Save Category
                </button>
            </div>
            
            <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg p-6">
                <div className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Category Name</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            value={category.name} 
                            onChange={handleChange} 
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary" 
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="slug" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Slug</label>
                        <input 
                            type="text" 
                            id="slug" 
                            name="slug" 
                            value={category.slug} 
                            onChange={handleSlugChange} 
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary font-mono text-sm" 
                            required
                        />
                         <p className="mt-2 text-xs text-gray-500 dark:text-dark-text-secondary">The "slug" is the URL-friendly version of the name. It is usually all lowercase and contains only letters, numbers, and hyphens.</p>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default AdminCategoryEditorPage;