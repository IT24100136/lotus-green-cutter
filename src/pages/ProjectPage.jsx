import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProject, createProject, removeItem } from '../utils/projectStorage';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import logo from '../assets/logo.jpg';

const ProjectPage = () => {
    const [project, setProject] = useState(getProject());
    const navigate = useNavigate();

    useEffect(() => {
        setProject(getProject());
    }, []);

    const handleCreateNew = () => {
        if(window.confirm("Start new project? Current items will be cleared.")) {
            const name = prompt("Enter Project Name:", "Factory Job 1");
            if (name) {
                const newProj = createProject(name);
                setProject(newProj);
            }
        }
    };

    const handleDeleteItem = (id) => {
        if(window.confirm("Remove this item?")) {
            removeItem(id);
            setProject(getProject());
        }
    };

    // --- NEW: Advanced Image Compressor ---
    // This shrinks the image to a max of 300px and compresses it to a lightweight JPEG
    const getCompressedBase64Image = async (imageUrl) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = () => {
                const canvas = document.createElement('canvas');
                // Maximum dimension size to keep file small
                const MAX_SIZE = 300;
                let width = img.width;
                let height = img.height;

                // Scale down proportionally
                if (width > height) {
                    if (width > MAX_SIZE) {
                        height *= MAX_SIZE / width;
                        width = MAX_SIZE;
                    }
                } else {
                    if (height > MAX_SIZE) {
                        width *= MAX_SIZE / height;
                        height = MAX_SIZE;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');

                // Force white background (removes transparent PNG bloat)
                ctx.fillStyle = "#FFFFFF";
                ctx.fillRect(0, 0, width, height);
                ctx.drawImage(img, 0, 0, width, height);

                // Export as heavily compressed JPEG (0.7 quality)
                resolve(canvas.toDataURL('image/jpeg', 0.7));
            };
            img.onerror = (error) => reject(error);
            img.src = imageUrl;
        });
    };

    const downloadFullPDF = async () => {
        try {
            const doc = new jsPDF();

            // 1. ADD HEADER COLOR
            doc.setFillColor(42, 183, 202);
            doc.rect(0, 0, 210, 45, 'F');

            // 2. ADD COMPRESSED LOGO
            try {
                // Fetch the small, compressed version
                const logoBase64 = await getCompressedBase64Image(logo);

                // addImage(data, format, x, y, width, height, alias, compressionMethod)
                // 'FAST' tells jsPDF to compress the binary data even further
                doc.addImage(logoBase64, 'JPEG', 14, 5, 30, 30, 'logo_alias', 'FAST');
            } catch (err) {
                console.warn("Logo loading failed", err);
            }

            // 3. ADD COMPANY NAME & TITLE
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(22);
            doc.setFont('helvetica', 'bold');
            doc.text("LOTUS GREEN", 50, 20);

            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            doc.text("HOME INTERIORS - CUTTING SHEET", 50, 28);

            // 4. PROJECT DETAILS
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(14);
            doc.text(`Project: ${project.name || 'Untitled'}`, 14, 60);
            doc.text(`Date: ${project.date || new Date().toLocaleDateString()}`, 14, 68);
            doc.text(`Total Items: ${project.items.length}`, 14, 76);

            let yPos = 90;

            // 5. LOOP THROUGH ITEMS
            project.items.forEach((item, index) => {
                if (yPos > 250) {
                    doc.addPage();
                    yPos = 20;
                }

                doc.setFillColor(240, 240, 240);
                doc.rect(14, yPos - 8, 182, 10, 'F');

                doc.setFontSize(12);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(51, 51, 51);
                doc.text(`#${index + 1}: ${item.description} (${item.dimensions} mm)`, 16, yPos - 1);

                const rows = item.list.map(part => [
                    part.part,
                    part.qty,
                    part.cut + ' mm',
                    part.detail
                ]);

                autoTable(doc, {
                    startY: yPos + 2,
                    head: [['Part', 'Qty', 'Length', 'Details']],
                    body: rows,
                    theme: 'grid',
                    headStyles: { fillColor: [34, 139, 34], fontSize: 10 },
                    styles: { fontSize: 9 },
                    margin: { left: 14, right: 14 }
                });

                const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY : yPos + 30;
                yPos = finalY + 20;
            });

            // 6. SAVE FILE
            const safeName = (project.name || 'project').replace(/[^a-z0-9]/gi, '_').toLowerCase();
            doc.save(`${safeName}_cutting_list.pdf`);

        } catch (error) {
            console.error("PDF Error:", error);
            alert("Error generating PDF: " + error.message);
        }
    };

    return (
        <div className="max-w-5xl mx-auto py-10 px-4">
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b pb-6">
                <div>
                    <h2 className="text-3xl font-bold text-lotusDark mb-2">{project.name}</h2>
                    <p className="text-gray-500">Created: {project.date} • {project.items.length} Items</p>
                </div>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <button onClick={handleCreateNew} className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">
                        New Project
                    </button>
                    <button onClick={downloadFullPDF} className="bg-lotusGreen text-white px-6 py-2 rounded font-bold shadow-md hover:bg-green-700 flex items-center gap-2">
                        <span>📄</span> Download PDF Bundle
                    </button>
                </div>
            </div>

            {project.items.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                    <p className="text-xl text-gray-400 mb-4">This project is empty.</p>
                    <button onClick={() => navigate('/')} className="text-lotusTeal font-bold hover:underline">
                        Go calculate some items!
                    </button>
                </div>
            ) : (
                <div className="grid gap-6">
                    {project.items.map((item, index) => (
                        <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-lg text-lotusDark">#{index+1} {item.description}</h3>
                                    <span className="bg-lotusBg text-lotusTeal px-2 py-1 rounded text-xs font-bold">
                                        {item.dimensions} mm
                                    </span>
                                </div>
                                <button onClick={() => handleDeleteItem(item.id)} className="text-red-400 hover:text-red-600 text-sm">
                                    Remove
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                    <tr className="bg-gray-50 text-left text-gray-500">
                                        <th className="p-2">Part</th>
                                        <th className="p-2">Qty</th>
                                        <th className="p-2">Cut</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {item.list.slice(0, 3).map((part, i) => (
                                        <tr key={i} className="border-b last:border-0">
                                            <td className="p-2">{part.part}</td>
                                            <td className="p-2">{part.qty}</td>
                                            <td className="p-2 font-bold">{part.cut}</td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProjectPage;