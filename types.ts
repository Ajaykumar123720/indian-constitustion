
export enum Section {
    Home = 'home',
    Learn = 'learn',
    Quiz = 'quiz',
    Discuss = 'discuss',
    Admin = 'admin'
}

export interface DiscussionPost {
    id: number;
    name: string;
    topic: string;
    message: string;
    date: string;
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correct: number;
}

export interface QuizStats {
    totalAttempts: number;
    totalCorrect: number;
    totalQuestions: number;
}
