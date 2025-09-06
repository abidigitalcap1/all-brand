import React, { useState } from 'react';

// FIX: Added explicit types for InputField props, making 'hint' optional to resolve errors.
interface InputFieldProps {
    label: string;
    id: string;
    type?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    hint?: string;
}

const InputField = ({ label, id, type = 'text', value, onChange, placeholder, hint }: InputFieldProps) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary mb-1">{label}</label>
        <input 
            type={type} 
            id={id} 
            name={id} 
            value={value} 
            onChange={onChange}
            placeholder={placeholder} 
            className="w-full px-3 py-2 bg-white dark:bg-dark-bg border border-gray-300 dark:border-dark-border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 dark:text-dark-text-primary" 
        />
        {hint && <p className="mt-1 text-xs text-gray-500 dark:text-dark-text-secondary">{hint}</p>}
    </div>
);

const TabButton = ({ label, isActive, onClick }) => (
     <button 
        onClick={onClick}
        className={`px-4 py-2 text-sm font-medium rounded-md ${isActive ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-dark-text-secondary hover:bg-gray-200 dark:hover:bg-dark-surface'}`}
    >
        {label}
    </button>
)

const GeneralSettings = ({ settings, handleChange }) => (
    <div className="space-y-6">
        <InputField label="Store Name" id="storeName" value={settings.storeName} onChange={handleChange} placeholder="e.g. My Awesome Store" />
        <div>
            <label htmlFor="logo" className="block text-sm font-medium text-gray-700 dark:text-dark-text-secondary mb-1">Store Logo</label>
            <input type="file" id="logo" name="logo" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
        </div>
        <InputField label="Support Email" id="supportEmail" type="email" value={settings.supportEmail} onChange={handleChange} placeholder="e.g. support@example.com" />
    </div>
);

const PaymentSettings = ({ settings, handleChange }) => (
     <div className="space-y-6">
        <p className="text-sm text-gray-600 dark:text-dark-text-secondary">Enter account details for manual payment methods. These will be shown to the customer upon checkout.</p>
        <InputField label="JazzCash Account Details" id="jazzcash" value={settings.jazzcash} onChange={handleChange} placeholder="e.g., Account Number: 0300-xxxxxxx, Title: John Doe" />
        <InputField label="Easypaisa Account Details" id="easypaisa" value={settings.easypaisa} onChange={handleChange} placeholder="e.g., Account Number: 0300-xxxxxxx, Title: John Doe" />
        <InputField label="Bank Transfer Details" id="bank" value={settings.bank} onChange={handleChange} placeholder="e.g., Bank Name, Account Title, IBAN" />
    </div>
);

const ShippingSettings = () => (
    <div>
        <p className="text-gray-600 dark:text-dark-text-secondary">Shipping settings are not yet available in this prototype.</p>
    </div>
);

const SEOSettings = ({ settings, handleChange }) => (
    <div className="space-y-6">
        <InputField label="Homepage Meta Title" id="seoTitle" value={settings.seoTitle} onChange={handleChange} placeholder="Your Store - Awesome Products" hint="Recommended: 50-60 characters." />
        <InputField label="Homepage Meta Description" id="seoDescription" value={settings.seoDescription} onChange={handleChange} placeholder="Discover the best products at Your Store." hint="Recommended: 150-160 characters." />
    </div>
);


const AdminSettingsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [settings, setSettings] = useState({
        storeName: 'All Brand Sale',
        supportEmail: 'support@allbrandsale.com',
        jazzcash: 'Acc: 03001234567, Title: Admin',
        easypaisa: '',
        bank: 'MyBank, Title: All Brand Sale, IBAN: PK...',
        seoTitle: 'All Brand Sale - Premium Socks for Everyone',
        seoDescription: 'Shop the best collection of socks for men, women, and kids. High-quality, comfortable, and stylish socks for every occasion.'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setSettings(prev => ({ ...prev, [id]: value }));
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'general': return <GeneralSettings settings={settings} handleChange={handleChange} />;
            case 'payments': return <PaymentSettings settings={settings} handleChange={handleChange} />;
            case 'shipping': return <ShippingSettings />;
            case 'seo': return <SEOSettings settings={settings} handleChange={handleChange} />;
            default: return null;
        }
    }

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-dark-text-primary mb-6">Store Settings</h1>
      
      <div className="bg-white dark:bg-dark-surface shadow-sm rounded-lg">
          <div className="p-4 border-b dark:border-dark-border">
              <div className="flex items-center space-x-2">
                  <TabButton label="General" isActive={activeTab === 'general'} onClick={() => setActiveTab('general')} />
                  <TabButton label="Payments" isActive={activeTab === 'payments'} onClick={() => setActiveTab('payments')} />
                  <TabButton label="Shipping" isActive={activeTab === 'shipping'} onClick={() => setActiveTab('shipping')} />
                  <TabButton label="SEO" isActive={activeTab === 'seo'} onClick={() => setActiveTab('seo')} />
              </div>
          </div>
          <form className="p-6" onSubmit={(e) => e.preventDefault()}>
            {renderContent()}
            <div className="flex justify-end mt-8 border-t dark:border-dark-border pt-6">
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-sm text-sm">
                    Save Settings
                </button>
            </div>
          </form>
      </div>
    </div>
  );
};

export default AdminSettingsPage;