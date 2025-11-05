
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getLessonContent = async (topic: string): Promise<string> => {
    try {
        const prompt = `Explain the "${topic}" of the Indian Constitution in a clear, structured way suitable for a general audience. Use headings, bullet points, and bold text for key terms. The output should be in markdown format. Do not include a title, start directly with the content.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error fetching lesson content:", error);
        return "Sorry, I couldn't fetch the lesson content at the moment. Please try again later.";
    }
};

export const generateQuizQuestions = async (): Promise<QuizQuestion[]> => {
    try {
        const prompt = "Generate 10 unique multiple-choice quiz questions about various aspects of the Indian Constitution. For each question, provide the question text, an array of 4 options, and the 0-based index of the correct answer. Ensure the questions cover different topics like Preamble, Fundamental Rights, Duties, and Government Structure.";

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            question: { type: Type.STRING },
                            options: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING },
                            },
                            correct: { type: Type.INTEGER },
                        },
                        required: ["question", "options", "correct"],
                    },
                },
            },
        });
        
        const jsonText = response.text.trim();
        const questions = JSON.parse(jsonText);

        // Basic validation
        if (Array.isArray(questions) && questions.every(q => q.question && Array.isArray(q.options) && typeof q.correct === 'number')) {
            return questions;
        } else {
            throw new Error("Invalid format for quiz questions received from API.");
        }

    } catch (error) {
        console.error("Error generating quiz questions:", error);
        // Fallback to a single question in case of an error
        return [
            {
                question: "Who is known as the Father of the Indian Constitution?",
                options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Dr. B.R. Ambedkar", "Sardar Patel"],
                correct: 2
            }
        ];
    }
};
