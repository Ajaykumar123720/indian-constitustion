
import React, { useState, useCallback } from 'react';
import { LESSON_TOPICS } from '../constants';
import { getLessonContent } from '../services/geminiService';
import MarkdownRenderer from './MarkdownRenderer';

const Learn: React.FC = () => {
    const [selectedLesson, setSelectedLesson] = useState<{id: string, title: string} | null>(null);
    const [lessonContent, setLessonContent] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleLessonClick = useCallback(async (lesson: {id: string, title: string}) => {
        setSelectedLesson(lesson);
        setIsLoading(true);
        setLessonContent('');
        const content = await getLessonContent(lesson.title);
        setLessonContent(content);
        setIsLoading(false);
    }, []);

    return (
        <div className="animate-fadeIn">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">📚 Learning Modules</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {LESSON_TOPICS.map((lesson) => (
                    <div
                        key={lesson.id}
                        onClick={() => handleLessonClick(lesson)}
                        className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border-l-4 border-orange-500"
                    >
                        <h3 className="text-xl font-bold text-blue-900 mb-2">{lesson.title}</h3>
                        <p className="text-gray-600">{lesson.description}</p>
                    </div>
                ))}
            </div>
            {selectedLesson && (
                <div className="mt-8 p-6 bg-white rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-blue-900 mb-4 border-b-2 border-orange-500 pb-2">{selectedLesson.title}</h2>
                    {isLoading ? (
                         <div className="flex justify-center items-center h-48">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-900"></div>
                        </div>
                    ) : (
                        <MarkdownRenderer content={lessonContent} />
                    )}
                </div>
            )}
        </div>
    );
};

export default Learn;
