import React, { useState, createContext, useContext, useMemo, useCallback } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminProductEditorPage from './pages/admin/AdminProductEditorPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminCustomersPage from './pages/admin/AdminCustomersPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminContentPage from './pages/admin/AdminContentPage';
import AdminPageEditor from './pages/admin/AdminPageEditor';
import AdminMarketingPage from './pages/admin/AdminMarketingPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminCategoryEditorPage from './pages/admin/AdminCategoryEditorPage';
import AdminNavigationPage from './pages/admin/AdminNavigationPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';
import AdminSliderManagerPage from './pages/admin/AdminSliderManagerPage';
import AdminSliderEditorPage from './pages/admin/AdminSliderEditorPage';


import { 
  products as initialProducts, 
  categories as initialCategories, 
  heroSlides as initialHeroSlides,
  pages as initialPages,
  discounts as initialDiscounts,
  adminUsers as initialAdminUsers
} from './constants';
import type { Product, CartItem, Category, HeroSlide, Page, Discount, AdminUser } from './types';

interface AppContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
  // Data Management
  products: Product[];
  deleteProduct: (productId: number) => void;
  categories: Category[];
  deleteCategory: (categoryId: number) => void;
  addCategory: (categoryData: { name: string; slug: string }) => void;
  updateCategory: (updatedCategory: Category) => void;
  heroSlides: HeroSlide[];
  deleteSlide: (slideId: number) => void;
  pages: Page[];
  deletePage: (pageId: number) => void;
  discounts: Discount[];
  deleteDiscount: (discountId: number) => void;
  adminUsers: AdminUser[];
  deleteUser: (userId: number) => void;
}

export const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

const Storefront: React.FC = () => {
  const location = useLocation();
  const { products } = useAppContext();
  const currentProduct = useMemo(() => {
    const pathParts = location.pathname.split('/');
    if (pathParts[1] === 'product' && pathParts[2]) {
      const productId = parseInt(pathParts[2], 10);
      return products.find(p => p.id === productId);
    }
    return undefined;
  }, [location.pathname, products]);

  return (
     <div className="flex flex-col min-h-screen font-inter text-text-primary bg-background">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton product={currentProduct} />
    </div>
  )
}

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAdmin } = useAppContext();
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route 
        path="/admin/*" 
        element={
          <ProtectedRoute>
            <AdminLayout>
              <Routes>
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="products" element={<AdminProductsPage />} />
                <Route path="products/new" element={<AdminProductEditorPage />} />
                <Route path="products/edit/:productId" element={<AdminProductEditorPage />} />
                <Route path="categories" element={<AdminCategoriesPage />} />
                <Route path="categories/new" element={<AdminCategoryEditorPage />} />
                <Route path="categories/edit/:categoryId" element={<AdminCategoryEditorPage />} />
                <Route path="orders" element={<AdminOrdersPage />} />
                <Route path="customers" element={<AdminCustomersPage />} />
                <Route path="analytics" element={<AdminAnalyticsPage />} />
                <Route path="content" element={<AdminContentPage />} />
                <Route path="navigation" element={<AdminNavigationPage />} />
                <Route path="content/new" element={<AdminPageEditor />} />
                <Route path="content/edit/:pageId" element={<AdminPageEditor />} />
                <Route path="design/slider" element={<AdminSliderManagerPage />} />
                <Route path="design/slider/new" element={<AdminSliderEditorPage />} />
                <Route path="design/slider/edit/:slideId" element={<AdminSliderEditorPage />} />
                <Route path="marketing" element={<AdminMarketingPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="profile" element={<AdminProfilePage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </AdminLayout>
          </ProtectedRoute>
        } 
      />
      {/* Storefront Routes */}
      <Route path="/*" element={<Storefront />} />
    </Routes>
  );
};


const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Centralized Data State
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(initialHeroSlides);
  const [pages, setPages] = useState<Page[]>(initialPages);
  const [discounts, setDiscounts] = useState<Discount[]>(initialDiscounts);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(initialAdminUsers);

  const login = useCallback(() => setIsAdmin(true), []);
  const logout = useCallback(() => setIsAdmin(false), []);

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);
  
  // Data Deletion Handlers
  const deleteProduct = useCallback((productId: number) => {
    setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
  }, []);
  
  const deleteCategory = useCallback((categoryId: number) => {
    setCategories(prevCategories => prevCategories.filter(c => c.id !== categoryId));
  }, []);

  const addCategory = useCallback((categoryData: { name: string; slug: string }) => {
    setCategories(prevCategories => {
        const newCategory: Category = {
            id: Math.max(0, ...prevCategories.map(c => c.id)) + 1, // Generate new ID
            ...categoryData
        };
        return [...prevCategories, newCategory];
    });
  }, []);

  const updateCategory = useCallback((updatedCategory: Category) => {
      setCategories(prevCategories => 
          prevCategories.map(c => c.id === updatedCategory.id ? updatedCategory : c)
      );
  }, []);

  const deleteSlide = useCallback((slideId: number) => {
    setHeroSlides(prevSlides => prevSlides.filter(s => s.id !== slideId));
  }, []);

  const deletePage = useCallback((pageId: number) => {
    setPages(prevPages => prevPages.filter(p => p.id !== pageId));
  }, []);

  const deleteDiscount = useCallback((discountId: number) => {
    setDiscounts(prevDiscounts => prevDiscounts.filter(d => d.id !== discountId));
  }, []);

  const deleteUser = useCallback((userId: number) => {
    setAdminUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
  }, []);


  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [cart]);

  const itemCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const appContextValue: AppContextType = useMemo(() => ({
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    itemCount,
    isAdmin,
    login,
    logout,
    products,
    deleteProduct,
    categories,
    deleteCategory,
    addCategory,
    updateCategory,
    heroSlides,
    deleteSlide,
    pages,
    deletePage,
    discounts,
    deleteDiscount,
    adminUsers,
    deleteUser,
  }), [
    cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, itemCount, isAdmin, login, logout,
    products, deleteProduct, categories, deleteCategory, addCategory, updateCategory, heroSlides, deleteSlide, pages, deletePage,
    discounts, deleteDiscount, adminUsers, deleteUser
  ]);
  
  return (
    <AppContext.Provider value={appContextValue}>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;