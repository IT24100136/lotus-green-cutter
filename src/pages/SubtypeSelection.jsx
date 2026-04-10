import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SelectionCard from '../components/SelectionCard';

const SubtypeSelection = () => {
    const { type } = useParams(); // Gets 'sliding' or 'casement' from URL
    const navigate = useNavigate();

    // Capitalize first letter for display
    const title = type.charAt(0).toUpperCase() + type.slice(1);

    return (
        <div className="flex flex-col items-center pt-10">
            <h2 className="text-3xl mb-10 font-bold text-lotusDark">Select {title} Category</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-4xl px-4">
                <SelectionCard
                    title="DOORS"
                    subtext={`View ${title} Door Options`}
                    onClick={() => navigate(`/${type}/doors`)}
                />
                <SelectionCard
                    title="WINDOWS"
                    subtext={`View ${title} Window Options`}
                    onClick={() => navigate(`/${type}/windows`)}
                />
            </div>

            <button onClick={() => navigate(-1)} className="mt-12 text-gray-500 hover:text-lotusTeal underline">
                &larr; Go Back
            </button>
        </div>
    );
};

export default SubtypeSelection;