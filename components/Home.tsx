
import React from 'react';
import { Section } from '../types';

interface HomeProps {
    setActiveSection: (section: Section) => void;
}

const Home: React.FC<HomeProps> = ({ setActiveSection }) => {
    return (
        <div className="animate-fadeIn">
            <div className="bg-gradient-to-r from-orange-300 via-white to-green-300 p-8 sm:p-12 md:p-16 rounded-2xl shadow-xl text-center">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
                    Promote awareness of the Indian Constitution
                </h1>
                <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
                    Learn the framework, fundamental rights, and duties through lessons, quizzes, and discussions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                        onClick={() => setActiveSection(Section.Learn)}
                        className="px-8 py-4 bg-red-600 text-white font-bold text-lg rounded-full shadow-lg hover:bg-red-700 hover:-translate-y-1 transition-transform duration-300 ease-in-out">
                        Start Learning
                    </button>
                    <button 
                        onClick={() => setActiveSection(Section.Quiz)}
                        className="px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-full shadow-lg hover:bg-gray-800 hover:-translate-y-1 transition-transform duration-300 ease-in-out">
                        Take a Quiz
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;
