import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSlide } from '../../types';
import FeatherIcon from '../../components/admin/FeatherIcon';
import { useAppContext } from '../../App';

const AdminSliderManagerPage: React.FC = () => {
    const { heroSlides, deleteSlide } = useAppContext();

    const handleDelete = (slideId: number) => {
        if (window.confirm('Are you sure you want to delete this slide?')) {
            deleteSlide(slideId);
        }
    };

    return (
        <div>
            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary">Homepage Slider</h1>
                    <p className="mt-1 text-gray-600 dark:text-dark-text-secondary">Manage the rotating hero banners on your homepage.</p>
                </div>
                <Link
                    to="/admin/design/slider/new"
                    className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
                >
                    <FeatherIcon name="plus" className="w-5 h-5 mr-2" />
                    Add New Slide
                </Link>
            </div>

            <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-dark-text-secondary">
                        <thead className="text-xs text-gray-700 dark:text-dark-text-secondary uppercase bg-gray-50 dark:bg-dark-bg">
                            <tr>
                                <th scope="col" className="px-6 py-3">Image</th>
                                <th scope="col" className="px-6 py-3">Title</th>
                                <th scope="col" className="px-6 py-3">Subtitle</th>
                                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {heroSlides.map((slide: HeroSlide) => (
                                <tr key={slide.id} className="bg-white dark:bg-dark-surface border-b dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg">
                                    <td className="px-6 py-4">
                                        <img src={slide.image} alt={slide.title} className="w-24 h-12 object-cover rounded" />
                                    </td>
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-dark-text-primary whitespace-nowrap">
                                        {slide.title}
                                    </th>
                                    <td className="px-6 py-4">{slide.subtitle}</td>
                                    <td className="px-6 py-4 text-right whitespace-nowrap">
                                        <Link to={`/admin/design/slider/edit/${slide.id}`} className="font-medium text-blue-600 hover:underline mr-4">Edit</Link>
                                        <button onClick={() => handleDelete(slide.id)} className="font-medium text-red-600 hover:underline">Delete</button>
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

export default AdminSliderManagerPage;