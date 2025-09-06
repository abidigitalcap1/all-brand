import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { pages } from '../../constants';
import FeatherIcon from '../../components/admin/FeatherIcon';

const AdminPageEditor: React.FC = () => {
    const { pageId } = useParams<{ pageId: string }>();
    const navigate = useNavigate();
    const isEditing = Boolean(pageId);

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [status, setStatus] = useState<'Published' | 'Draft'>('Draft');
    const [seoTitle, setSeoTitle] = useState('');
    const [seoDescription, setSeoDescription] = useState('');

    useEffect(() => {
        if (isEditing) {
            const page = pages.find(p => p.id === parseInt(pageId!));
            if (page) {
                setTitle(page.title);
                setContent(page.content);
                setStatus(page.status);
                setSeoTitle(page.seoTitle);
                setSeoDescription(page.seoDescription);
            } else {
                // Handle page not found, maybe redirect
            }
        }
    }, [pageId, isEditing]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would save the data to your backend
        console.log({ title, content, status, seoTitle, seoDescription });
        alert('Page saved! (Check console for data)');
        navigate('/admin/content');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">
                        {isEditing ? `Edit Page: ${title}` : 'Create New Page'}
                    </h1>
                     <Link to="/admin/content" className="text-sm text-blue-600 hover:underline flex items-center mt-1">
                        <FeatherIcon name="arrow-left" className="w-4 h-4 mr-1" />
                        Back to Pages
                    </Link>
                </div>
                <button 
                    type="submit"
                    className="flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
                >
                    Save Page
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Main Content Card */}
                    <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg">
                        <div className="p-6">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Title</label>
                                <input 
                                    type="text" 
                                    id="title" 
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="mt-1 block w-full px-3 py-2 text-lg font-semibold border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary"
                                />
                            </div>
                            <div className="mt-4">
                                 <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Content</label>
                                <textarea 
                                    id="content" 
                                    rows={10}
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary"
                                ></textarea>
                            </div>
                        </div>
                    </div>

                    {/* SEO Card */}
                    <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg">
                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Search Engine Listing</h3>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="seoTitle" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Meta Title</label>
                                    <input type="text" id="seoTitle" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-md shadow-sm bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary" />
                                    <p className="mt-1 text-xs text-gray-500 dark:text-dark-text-secondary">{seoTitle.length} of 60 characters used.</p>
                                </div>
                                <div>
                                    <label htmlFor="seoDescription" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Meta Description</label>
                                    <textarea id="seoDescription" rows={3} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-md shadow-sm bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary"></textarea>
                                    <p className="mt-1 text-xs text-gray-500 dark:text-dark-text-secondary">{seoDescription.length} of 160 characters used.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Card for Status */}
                <div className="space-y-6">
                     <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg">
                        <div className="p-6">
                             <h3 className="text-lg font-semibold text-gray-800 dark:text-dark-text-primary mb-4">Status</h3>
                             <select 
                                id="status"
                                value={status}
                                onChange={(e) => setStatus(e.target.value as 'Published' | 'Draft')}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-dark-border focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary"
                            >
                                <option value="Published">Published</option>
                                <option value="Draft">Draft</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default AdminPageEditor;
