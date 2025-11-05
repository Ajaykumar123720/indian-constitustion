
import React, { useState } from 'react';
import { DiscussionPost, QuizStats } from '../types';

interface AdminProps {
    discussions: DiscussionPost[];
    quizStats: QuizStats;
    onDeleteDiscussion: (id: number) => void;
}

const Admin: React.FC<AdminProps> = ({ discussions, quizStats, onDeleteDiscussion }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (username === 'admin' && password === 'admin123') {
            setIsLoggedIn(true);
        } else {
            alert('Invalid credentials! Demo: admin / admin123');
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setUsername('');
        setPassword('');
    };
    
    const avgScore = quizStats.totalAttempts > 0 ? Math.round((quizStats.totalCorrect / quizStats.totalQuestions) * 100) : 0;


    if (!isLoggedIn) {
        return (
            <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-xl shadow-2xl animate-fadeIn">
                <h2 className="text-3xl font-bold text-blue-900 text-center mb-6">🔐 Admin Login</h2>
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="block text-blue-900 font-semibold mb-2">Username</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="admin" className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-blue-900 font-semibold mb-2">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors" />
                    </div>
                    <button type="submit" className="w-full py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-red-600 transition-transform hover:-translate-y-0.5">Login</button>
                    <p className="text-center mt-4 text-sm text-gray-500">Demo credentials: admin / admin123</p>
                </form>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-xl animate-fadeIn">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-blue-900">📊 Admin Dashboard</h2>
                <button onClick={handleLogout} className="px-5 py-2 bg-red-600 text-white font-bold rounded-full shadow-lg hover:bg-red-700">Logout</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard number="6" label="Lessons" />
                <StatCard number={quizStats.totalQuestions / (quizStats.totalAttempts || 1)} label="Quiz Questions" />
                <StatCard number={discussions.length} label="Discussions" />
                <StatCard number={quizStats.totalAttempts} label="Quiz Attempts" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-6 bg-orange-50 rounded-lg">
                    <h3 className="text-xl font-bold text-blue-900 mb-4">Recent Discussions</h3>
                    <ul className="space-y-3">
                        {discussions.length > 0 ? discussions.slice(0, 5).map(d => (
                             <li key={d.id} className="bg-white p-3 rounded-lg flex justify-between items-center shadow-sm">
                                <div>
                                    <p className="font-semibold text-gray-800">{d.topic}</p>
                                    <p className="text-sm text-gray-500">by {d.name}</p>
                                </div>
                                <button onClick={() => onDeleteDiscussion(d.id)} className="px-4 py-1 bg-red-500 text-white text-sm font-semibold rounded-full hover:bg-red-600">Delete</button>
                            </li>
                        )) : <li className="text-center text-gray-500 py-5">No discussions yet</li>}
                    </ul>
                </div>

                <div className="p-6 bg-orange-50 rounded-lg">
                    <h3 className="text-xl font-bold text-blue-900 mb-4">Quiz Statistics</h3>
                    <div className="bg-white p-4 rounded-lg shadow-sm space-y-3">
                        <p><strong>Average Score:</strong> <span className="font-bold text-orange-600">{avgScore}%</span></p>
                        <p><strong>Total Attempts:</strong> <span className="font-bold text-orange-600">{quizStats.totalAttempts}</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

interface StatCardProps {
    number: number | string;
    label: string;
}

const StatCard: React.FC<StatCardProps> = ({ number, label }) => (
    <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 rounded-lg shadow-lg text-center">
        <div className="text-4xl font-extrabold">{number}</div>
        <div className="text-md opacity-90 mt-1">{label}</div>
    </div>
);


export default Admin;
