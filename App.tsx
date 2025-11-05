
import React, { useState, useCallback } from 'react';
import { Section, DiscussionPost, QuizStats } from './types';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Learn from './components/Learn';
import Quiz from './components/Quiz';
import Discuss from './components/Discuss';
import Admin from './components/Admin';

const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState<Section>(Section.Home);
    const [discussions, setDiscussions] = useState<DiscussionPost[]>([]);
    const [quizStats, setQuizStats] = useState<QuizStats>({ totalAttempts: 0, totalCorrect: 0, totalQuestions: 0 });

    const handleAddDiscussion = (post: Omit<DiscussionPost, 'id' | 'date'>) => {
        const newPost: DiscussionPost = {
            ...post,
            id: Date.now(),
            date: new Date().toLocaleString()
        };
        setDiscussions(prev => [newPost, ...prev]);
    };

    const handleDeleteDiscussion = (id: number) => {
        setDiscussions(prev => prev.filter(p => p.id !== id));
    };

    const updateQuizStats = useCallback((score: number, totalQuestions: number) => {
        setQuizStats(prev => ({
            totalAttempts: prev.totalAttempts + 1,
            totalCorrect: prev.totalCorrect + score,
            totalQuestions: prev.totalQuestions + totalQuestions,
        }));
    }, []);

    const renderSection = () => {
        switch (activeSection) {
            case Section.Home:
                return <Home setActiveSection={setActiveSection} />;
            case Section.Learn:
                return <Learn />;
            case Section.Quiz:
                return <Quiz onQuizComplete={updateQuizStats} />;
            case Section.Discuss:
                return <Discuss discussions={discussions} onPostDiscussion={handleAddDiscussion} />;
            case Section.Admin:
                return <Admin discussions={discussions} quizStats={quizStats} onDeleteDiscussion={handleDeleteDiscussion} />;
            default:
                return <Home setActiveSection={setActiveSection} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 text-gray-800">
            <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
            <main className="container mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
                {renderSection()}
            </main>
        </div>
    );
};

export default App;
