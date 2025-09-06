import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { HeroSlide } from '../../types';
import { useAppContext } from '../../App';

const AdminSliderEditorPage: React.FC = () => {
    const { slideId } = useParams<{ slideId: string }>();
    const navigate = useNavigate();
    const { heroSlides, deleteSlide } = useAppContext();
    const isEditing = Boolean(slideId);

    const [slide, setSlide] = useState<Partial<HeroSlide>>({
        image: '',
        title: '',
        subtitle: '',
        buttonText: '',
    });

    useEffect(() => {
        if (isEditing) {
            const existingSlide = heroSlides.find(s => s.id === parseInt(slideId!));
            if (existingSlide) {
                setSlide(existingSlide);
            }
        }
    }, [slideId, isEditing, heroSlides]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setSlide(prev => ({ ...prev, [name]: value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would save the data to your backend
        console.log("Saving slide:", slide);
        alert('Slide saved successfully! (Simulation)');
        navigate('/admin/design/slider');
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this slide?')) {
            if (slide.id) {
                deleteSlide(slide.id);
                alert('Slide deleted successfully!');
                navigate('/admin/design/slider');
            }
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">
                        {isEditing ? `Edit Slide` : 'Create New Slide'}
                    </h1>
                     <Link to="/admin/design/slider" className="text-sm text-blue-600 hover:underline flex items-center mt-1">
                        <FeatherIcon name="arrow-left" className="w-4 h-4 mr-1" />
                        Back to Slider Management
                    </Link>
                </div>
                <button 
                    type="submit"
                    className="flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
                >
                    Save Slide
                </button>
            </div>

            <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg">
                <div className="p-6 space-y-6">
                     <div>
                        <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Image URL</label>
                        <input 
                            type="text" 
                            id="image" 
                            name="image"
                            value={slide.image}
                            onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary"
                            placeholder="https://example.com/image.jpg"
                        />
                        {slide.image && (
                            <div className="mt-4">
                                <p className="text-sm font-medium text-gray-700 dark:text-dark-text-secondary mb-2">Image Preview:</p>
                                <img src={slide.image} alt="Slide preview" className="w-full max-w-md h-auto object-cover rounded-md border dark:border-dark-border" />
                            </div>
                        )}
                    </div>
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Title</label>
                        <input 
                            type="text" 
                            id="title" 
                            name="title"
                            value={slide.title}
                            onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary"
                        />
                    </div>
                    <div>
                        <label htmlFor="subtitle" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Subtitle</label>
                        <input 
                            type="text" 
                            id="subtitle" 
                            name="subtitle"
                            value={slide.subtitle}
                            onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary"
                        />
                    </div>
                    <div>
                        <label htmlFor="buttonText" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary">Button Text</label>
                        <input 
                            type="text" 
                            id="buttonText" 
                            name="buttonText"
                            value={slide.buttonText}
                            onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text-primary"
                        />
                    </div>
                </div>
                 {isEditing && (
                    <div className="px-6 py-4 bg-gray-50 dark:bg-dark-bg border-t dark:border-dark-border rounded-b-lg flex justify-end">
                       <button 
                            type="button"
                            onClick={handleDelete}
                            className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                            <FeatherIcon name="trash-2" className="w-5 h-5 mr-2" />
                            Delete Slide
                        </button>
                    </div>
                )}
            </div>
        </form>
    );
};

export default AdminSliderEditorPage;