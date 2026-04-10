import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { calculateCuttings } from '../utils/formulas';
import { addItemToProject } from '../utils/projectStorage'; // IMPORT THIS

const InputPage = () => {
    const { type, subtype, config } = useParams();
    const navigate = useNavigate();
    const [dim, setDim] = useState({ w: '', h: '' });
    const [list, setList] = useState(null);
    const [added, setAdded] = useState(false); // State for "Added" animation

    const handleCalculate = () => {
        if (!dim.w || !dim.h) return alert("Please enter both width and height");
        const results = calculateCuttings(type, subtype, config, dim.w, dim.h);
        setList(results);
        setAdded(false); // Reset added state on new calc
    };

    const handleAddToProject = () => {
        const description = `${type.toUpperCase()} ${subtype} - ${config}`;
        const dimensions = `${dim.w} x ${dim.h}`;

        // Save to storage
        addItemToProject(description, dimensions, list);

        // Show feedback
        setAdded(true);

        // Optional: Ask to go to project page?
        // if(confirm("Added! Go to Project View?")) navigate('/project');
    };

    return (
        <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden mt-10">
            <div className="bg-lotusTeal p-6 text-white text-center">
                <h2 className="text-2xl font-bold uppercase">{config} {subtype}</h2>
                <p className="opacity-90">Enter Dimensions</p>
            </div>

            <div className="p-8">
                {/* Inputs */}
                <div className="flex gap-6 mb-8">
                    <div className="flex-1">
                        <label className="block text-gray-700 font-bold mb-2">Width</label>
                        <div className="flex">
                            <input type="number" className="w-full p-4 border rounded-l text-2xl" placeholder="0"
                                   onChange={e => setDim({...dim, w: e.target.value})} />
                            <span className="bg-gray-100 p-4 border rounded-r font-bold text-gray-500">mm</span>
                        </div>
                    </div>
                    <div className="flex-1">
                        <label className="block text-gray-700 font-bold mb-2">Height</label>
                        <div className="flex">
                            <input type="number" className="w-full p-4 border rounded-l text-2xl" placeholder="0"
                                   onChange={e => setDim({...dim, h: e.target.value})} />
                            <span className="bg-gray-100 p-4 border rounded-r font-bold text-gray-500">mm</span>
                        </div>
                    </div>
                </div>

                <button onClick={handleCalculate} className="w-full bg-lotusDark hover:bg-gray-800 text-white font-bold py-4 rounded-lg text-xl mb-8">
                    CALCULATE
                </button>

                {/* Results Area */}
                {list && (
                    <div className="animate-fade-in">
                        <div className="flex justify-between items-center mb-4 border-b pb-4">
                            <h3 className="text-xl font-bold text-lotusDark">Cutting List</h3>

                            {/* ADD TO PROJECT BUTTON */}
                            <button
                                onClick={handleAddToProject}
                                disabled={added}
                                className={`px-6 py-2 rounded font-bold shadow transition-all ${
                                    added ? 'bg-green-100 text-green-700' : 'bg-lotusGreen text-white hover:bg-green-700'
                                }`}
                            >
                                {added ? '✓ Added to Project' : '+ Add to Project'}
                            </button>
                        </div>

                        <table className="w-full text-left border-collapse mb-6">
                            <thead>
                            <tr className="bg-gray-100 text-sm uppercase text-gray-600">
                                <th className="p-3 border">Part</th>
                                <th className="p-3 border text-center">Qty</th>
                                <th className="p-3 border text-right">Cut</th>
                                <th className="p-3 border">Detail</th>
                            </tr>
                            </thead>
                            <tbody>
                            {list.map((item, i) => (
                                <tr key={i} className="border-b">
                                    <td className="p-3 border font-medium">{item.part}</td>
                                    <td className="p-3 border text-center">{item.qty}</td>
                                    <td className="p-3 border text-right font-bold text-lotusTeal">{item.cut} mm</td>
                                    <td className="p-3 border text-sm text-gray-500">{item.detail}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="bg-gray-50 p-4 text-center">
                <button onClick={() => navigate(-1)} className="text-gray-500 underline text-sm">Cancel & Go Back</button>
            </div>
        </div>
    );
};

export default InputPage;