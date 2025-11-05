
import React from 'react';
import { Section } from '../types';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
    activeSection: Section;
    setActiveSection: (section: Section) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
    return (
        <nav className="bg-gradient-to-r from-orange-500 to-red-600 shadow-lg sticky top-0 z-50 p-4">
            <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center">
                <div className="text-2xl font-bold text-white mb-3 md:mb-0">
                    Indian Constitution
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50
                                ${activeSection === item.id 
                                    ? 'bg-blue-900 text-white shadow-md' 
                                    : 'bg-white text-blue-900 hover:bg-blue-900 hover:text-white hover:-translate-y-0.5'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
