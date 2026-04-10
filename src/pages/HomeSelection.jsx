import React from 'react';
import { useNavigate } from 'react-router-dom';
import SelectionCard from '../components/SelectionCard';

const HomeSelection = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center h-full py-10">
            <h2 className="text-3xl mb-10 font-bold text-lotusDark">Select System Type</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-4xl px-4">
                <SelectionCard
                    title="SLIDING SYSTEM"
                    subtext="Windows & Doors (2, 3, 4 Sash)"
                    onClick={() => navigate('/sliding')}
                />
                <SelectionCard
                    title="CASEMENT SYSTEM"
                    subtext="Openable Windows & Doors"
                    onClick={() => navigate('/casement')}
                />
            </div>
        </div>
    );
};

export default HomeSelection;