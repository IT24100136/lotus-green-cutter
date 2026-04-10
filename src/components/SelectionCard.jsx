import React from 'react';

const SelectionCard = ({ title, subtext, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center justify-center cursor-pointer
                   border-2 border-transparent hover:border-lotusTeal transition-all duration-300
                   hover:shadow-2xl hover:scale-105 transform h-64 group"
        >
            <h2 className="text-3xl font-bold text-lotusDark group-hover:text-lotusTeal transition-colors mb-2 text-center">
                {title}
            </h2>
            {subtext && <p className="text-gray-500 text-sm">{subtext}</p>}
        </div>
    );
};

export default SelectionCard;