import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSettings, saveSettings } from '../utils/formulas';

// Helper Input Component
const AdminInput = ({ label, value, onChange }) => (
    <div className="mb-2">
        <label className="block text-xs mb-1 text-gray-500 font-semibold uppercase">{label}</label>
        <div className="flex">
            <input
                type="number"
                step="0.1"
                className="w-full p-2 border border-r-0 rounded-l focus:outline-none focus:border-lotusTeal text-sm"
                value={value}
                onChange={onChange}
            />
            <span className="bg-gray-200 border border-l-0 rounded-r px-2 py-2 text-gray-600 text-xs flex items-center">
                mm
            </span>
        </div>
    </div>
);

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [settings, setSettings] = useState(null);
    const [savedMsg, setSavedMsg] = useState('');

    useEffect(() => {
        if (!sessionStorage.getItem('isAdmin')) {
            navigate('/admin');
            return;
        }
        setSettings(getSettings());
    }, [navigate]);

    // Handle 4-level deep change: System -> Part -> Orientation -> Field
    const handleChange = (system, part, orient, field, value) => {
        setSettings(prev => ({
            ...prev,
            [system]: {
                ...prev[system],
                [part]: {
                    ...prev[system][part],
                    [orient]: {
                        ...prev[system][part][orient],
                        [field]: parseFloat(value) || 0
                    }
                }
            }
        }));
    };

    const handleSave = () => {
        saveSettings(settings);
        setSavedMsg('Settings Saved Successfully!');
        setTimeout(() => setSavedMsg(''), 3000);
    };

    // Reusable Component for a Part Block (e.g. "Casement Frame")
    // Renders both Horizontal and Vertical settings side-by-side
    const PartSettingsBlock = ({ title, system, part }) => {
        const data = settings[system][part];
        return (
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-bold mb-4 text-lotusDark uppercase tracking-wide border-b pb-2">{title}</h4>
                <div className="grid grid-cols-2 gap-4">
                    {/* Horizontal Column */}
                    <div>
                        <h5 className="text-xs font-bold text-lotusTeal mb-2">HORIZONTAL (Width)</h5>
                        <AdminInput label="Welding (+)" value={data.horizontal.welding}
                                    onChange={(e) => handleChange(system, part, 'horizontal', 'welding', e.target.value)} />
                        <AdminInput label="Tolerance (-)" value={data.horizontal.tolerance}
                                    onChange={(e) => handleChange(system, part, 'horizontal', 'tolerance', e.target.value)} />
                    </div>
                    {/* Vertical Column */}
                    <div>
                        <h5 className="text-xs font-bold text-lotusTeal mb-2">VERTICAL (Height)</h5>
                        <AdminInput label="Welding (+)" value={data.vertical.welding}
                                    onChange={(e) => handleChange(system, part, 'vertical', 'welding', e.target.value)} />
                        <AdminInput label="Tolerance (-)" value={data.vertical.tolerance}
                                    onChange={(e) => handleChange(system, part, 'vertical', 'tolerance', e.target.value)} />
                    </div>
                </div>
            </div>
        );
    };

    if (!settings) return <div className="p-10 text-center">Loading Settings...</div>;

    return (
        <div className="max-w-5xl mx-auto py-10 px-4">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-lotusDark">System Configuration</h2>
                <button onClick={() => navigate('/')} className="text-lotusTeal underline font-bold">
                    &larr; Back to Home
                </button>
            </div>

            {/* 1. CASEMENT */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8 border-t-4 border-lotusGreen">
                <h3 className="text-xl font-bold mb-6 text-lotusGreen">Casement System</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <PartSettingsBlock title="Frame Profile" system="casement" part="frame" />
                    <PartSettingsBlock title="Sash Profile" system="casement" part="sash" />
                </div>
            </div>

            {/* 2. SLIDING DOORS */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8 border-t-4 border-lotusTeal">
                <h3 className="text-xl font-bold mb-6 text-lotusTeal">Sliding Doors</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <PartSettingsBlock title="Frame Profile" system="sliding_doors" part="frame" />
                    <PartSettingsBlock title="Sash Profile" system="sliding_doors" part="sash" />
                </div>
            </div>

            {/* 3. SLIDING WINDOWS */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8 border-t-4 border-blue-500">
                <h3 className="text-xl font-bold mb-6 text-blue-500">Sliding Windows</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <PartSettingsBlock title="Frame Profile" system="sliding_windows" part="frame" />
                    <PartSettingsBlock title="Sash Profile" system="sliding_windows" part="sash" />
                </div>
            </div>

            <button
                onClick={handleSave}
                className="w-full bg-lotusGreen text-white font-bold py-4 rounded-lg text-xl hover:bg-green-700 transition shadow-lg mb-10"
            >
                SAVE ALL CHANGES
            </button>

            {savedMsg && (
                <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-8 py-4 rounded-full shadow-2xl animate-bounce">
                    {savedMsg}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;