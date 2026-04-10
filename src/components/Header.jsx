import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';

const Header = () => {
    return (
        <header className="bg-white shadow-md p-4 border-b-4 border-lotusGreen mb-6">
            <div className="container mx-auto flex items-center justify-between">
                {/* Logo Section */}
                <Link to="/" className="flex items-center">
                    <img src={logo} alt="Lotus Green" className="h-16 mr-4 object-contain" />
                    <div className="hidden md:block">
                        <h1 className="text-2xl font-bold text-lotusDark">LOTUS <span className="text-lotusGreen">GREEN</span></h1>
                        <p className="text-xs text-lotusTeal tracking-widest font-bold">CUTTING SYSTEM</p>
                    </div>
                </Link>

                {/* Project Button */}
                <Link to="/project" className="flex items-center gap-2 bg-lotusTeal text-white px-4 py-2 rounded-lg hover:bg-cyan-600 transition shadow">
                    <span className="text-xl">📂</span>
                    <span className="font-bold">My Project</span>
                </Link>
            </div>
        </header>
    );
};

export default Header;