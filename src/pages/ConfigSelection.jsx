import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SelectionCard from '../components/SelectionCard';
import { systemOptions } from '../utils/options';

const ConfigSelection = () => {
    const { type, subtype } = useParams(); // e.g. type='sliding', subtype='windows'
    const navigate = useNavigate();

    // Get the specific list of options based on URL
    const options = systemOptions[type]?.[subtype] || [];

    return (
        <div className="flex flex-col items-center pt-10">
            <h2 className="text-3xl mb-2 font-bold text-lotusDark capitalize">{type} {subtype}</h2>
            <p className="mb-10 text-gray-500">Select Configuration</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl px-4">
                {options.map((opt) => (
                    <SelectionCard
                        key={opt.id}
                        title={opt.label}
                        onClick={() => navigate(`/${type}/${subtype}/${opt.id}`)}
                    />
                ))}
            </div>

            <button onClick={() => navigate(-1)} className="mt-12 text-gray-500 hover:text-lotusTeal underline">
                &larr; Go Back
            </button>
        </div>
    );
};

export default ConfigSelection;