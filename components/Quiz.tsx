
import React, { useState, useEffect, useCallback } from 'react';
import { QuizQuestion } from '../types';
import { generateQuizQuestions } from '../services/geminiService';

interface QuizProps {
    onQuizComplete: (score: number, totalQuestions: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ onQuizComplete }) => {
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [isAnswered, setIsAnswered] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const startQuiz = useCallback(async () => {
        setIsLoading(true);
        setIsFinished(false);
        setCurrentQuestionIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        const fetchedQuestions = await generateQuizQuestions();
        setQuestions(fetchedQuestions);
        setIsLoading(false);
    }, []);

    useEffect(() => {
        startQuiz();
         // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleAnswerSelect = (index: number) => {
        if (!isAnswered) {
            setSelectedAnswer(index);
        }
    };

    const handleSubmit = () => {
        if (selectedAnswer === null) return;

        setIsAnswered(true);
        if (selectedAnswer === questions[currentQuestionIndex].correct) {
            setScore(prev => prev + 1);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
        } else {
            setIsFinished(true);
            onQuizComplete(score, questions.length);
        }
    };
    
    const getOptionClass = (index: number) => {
        if (!isAnswered) {
            return selectedAnswer === index ? 'bg-orange-500 text-white border-orange-500' : 'bg-white hover:bg-orange-100';
        }
        if (index === questions[currentQuestionIndex].correct) {
            return 'bg-green-600 text-white border-green-600';
        }
        if (index === selectedAnswer) {
            return 'bg-red-600 text-white border-red-600';
        }
        return 'bg-white';
    };

    if (isLoading) {
        return (
            <div className="bg-white p-8 rounded-lg shadow-xl max-w-3xl mx-auto text-center animate-fadeIn">
                 <h2 className="text-2xl font-bold text-blue-900 mb-4">Generating Your Quiz...</h2>
                 <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-900"></div>
                </div>
            </div>
        )
    }

    if (isFinished) {
        const percentage = Math.round((score / questions.length) * 100);
        let message = '';
        if (percentage >= 80) message = 'Excellent! You have great knowledge of the Constitution! 🎉';
        else if (percentage >= 60) message = 'Good job! Keep learning more! 👍';
        else message = 'Keep studying! You can do better! 📚';
        return (
            <div className="bg-white p-8 rounded-lg shadow-xl max-w-3xl mx-auto text-center animate-fadeIn">
                 <h2 className="text-3xl font-bold text-blue-900 mb-4">Quiz Completed!</h2>
                 <div className="text-6xl my-4">🏆</div>
                 <div className="text-3xl text-orange-600 font-bold mb-4">
                    Your Score: {score}/{questions.length} ({percentage}%)
                 </div>
                 <p className="text-lg text-gray-700 mb-6">{message}</p>
                 <button onClick={startQuiz} className="px-6 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-orange-600 hover:-translate-y-0.5 transition-transform">
                    Restart Quiz
                 </button>
            </div>
        )
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-xl max-w-3xl mx-auto animate-fadeIn">
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-blue-900">🎓 Constitution Quiz</h2>
                <div className="text-lg font-semibold text-orange-600 mt-2">Score: {score}/{questions.length}</div>
            </div>
            {currentQuestion && (
                 <div>
                    <div className="p-6 bg-orange-50 rounded-lg border-l-4 border-orange-500 mb-6">
                        <p className="text-sm text-gray-600 font-semibold">Question {currentQuestionIndex + 1} of {questions.length}</p>
                        <p className="text-xl font-semibold text-blue-900 mt-1">{currentQuestion.question}</p>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {currentQuestion.options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleAnswerSelect(index)}
                                disabled={isAnswered}
                                className={`p-4 rounded-lg border-2 text-left font-medium transition-all duration-300 ${getOptionClass(index)}`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                 </div>
            )}
             <div className="mt-8 flex justify-center gap-4">
                {!isAnswered ? (
                    <button onClick={handleSubmit} disabled={selectedAnswer === null} className="px-6 py-3 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed">Submit Answer</button>
                ) : (
                    <button onClick={handleNext} className="px-6 py-3 bg-blue-900 text-white font-bold rounded-full shadow-lg hover:bg-blue-800">Next Question</button>
                )}
            </div>
        </div>
    );
};

export default Quiz;
