
import React, { useState } from 'react';
import { DiscussionPost } from '../types';

interface DiscussProps {
    discussions: DiscussionPost[];
    onPostDiscussion: (post: Omit<DiscussionPost, 'id' | 'date'>) => void;
}

const Discuss: React.FC<DiscussProps> = ({ discussions, onPostDiscussion }) => {
    const [name, setName] = useState('');
    const [topic, setTopic] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && topic && message) {
            onPostDiscussion({ name, topic, message });
            setName('');
            setTopic('');
            setMessage('');
        }
    };

    return (
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-xl animate-fadeIn">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">💬 Discussion Forum</h2>
            <div className="p-6 bg-orange-50 rounded-lg mb-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Start a Discussion</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="discussName" className="block text-blue-900 font-semibold mb-2">Your Name</label>
                        <input type="text" id="discussName" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Enter your name" className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="discussTopic" className="block text-blue-900 font-semibold mb-2">Topic</label>
                        <input type="text" id="discussTopic" value={topic} onChange={(e) => setTopic(e.target.value)} required placeholder="Discussion topic" className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="discussMessage" className="block text-blue-900 font-semibold mb-2">Your Message</label>
                        <textarea id="discussMessage" value={message} onChange={(e) => setMessage(e.target.value)} required placeholder="Share your thoughts..." className="w-full p-3 border-2 border-gray-300 rounded-lg h-32 resize-y focus:outline-none focus:border-orange-500 transition-colors"></textarea>
                    </div>
                    <button type="submit" className="px-6 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-red-600 hover:-translate-y-0.5 transition-transform">Post Discussion</button>
                </form>
            </div>
            <div className="space-y-6">
                {discussions.length > 0 ? (
                    discussions.map(d => (
                        <div key={d.id} className="bg-white p-5 rounded-lg shadow-md border-l-4 border-blue-900">
                            <div className="flex justify-between items-center border-b pb-3 mb-3">
                                <span className="font-bold text-blue-900">{d.name}</span>
                                <span className="text-sm text-gray-500">{d.date}</span>
                            </div>
                            <h4 className="text-lg font-semibold text-gray-800 mb-2">{d.topic}</h4>
                            <p className="text-gray-600 whitespace-pre-wrap">{d.message}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 py-10">No discussions yet. Be the first to start one!</p>
                )}
            </div>
        </div>
    );
};

export default Discuss;
