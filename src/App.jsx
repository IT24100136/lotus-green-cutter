// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import HomeSelection from './pages/HomeSelection';
import SubtypeSelection from './pages/SubtypeSelection';
import ConfigSelection from './pages/ConfigSelection';
import InputPage from './pages/InputPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProjectPage from './pages/ProjectPage'; // NEW IMPORT

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col bg-lotusBg">
                <Header />
                <main className="flex-grow container mx-auto pb-10">
                    <Routes>
                        <Route path="/" element={<HomeSelection />} />
                        <Route path="/admin" element={<AdminLogin />} />
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/project" element={<ProjectPage />} /> {/* NEW ROUTE */}

                        <Route path="/:type" element={<SubtypeSelection />} />
                        <Route path="/:type/:subtype" element={<ConfigSelection />} />
                        <Route path="/:type/:subtype/:config" element={<InputPage />} />
                    </Routes>
                </main>

                <footer className="text-center py-6 text-gray-400 text-sm">
                    <p>&copy; 2025 Lotus Green Home Interiors</p>
                    <div className="space-x-4 mt-2">
                        <Link to="/project" className="hover:text-lotusTeal">Current Project</Link>
                        <span>|</span>
                        <Link to="/admin" className="hover:text-lotusTeal">Admin Access</Link>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;