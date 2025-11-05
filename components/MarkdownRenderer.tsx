
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const renderContent = () => {
    return content.split('\n').map((line, index) => {
      line = line.trim();
      
      // Headings
      if (line.startsWith('###')) {
        return <h3 key={index} className="text-lg font-semibold text-blue-800 mt-4 mb-2">{line.replace(/###/g, '').trim()}</h3>;
      }
      if (line.startsWith('##')) {
        return <h2 key={index} className="text-xl font-bold text-blue-900 mt-6 mb-3">{line.replace(/##/g, '').trim()}</h2>;
      }
      if (line.startsWith('#')) {
        return <h1 key={index} className="text-2xl font-extrabold text-blue-900 mt-8 mb-4">{line.replace(/#/g, '').trim()}</h1>;
      }

      // Unordered list item
      if (line.startsWith('* ')) {
        const itemContent = line.substring(2);
        const parts = itemContent.split('**').map((part, i) => 
            i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-800">{part}</strong> : part
        );
        return <li key={index} className="ml-5 list-disc text-gray-700 my-2">{parts}</li>;
      }
      
      // Paragraph with bolding
      if (line) {
        const parts = line.split('**').map((part, i) => 
            i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-800">{part}</strong> : part
        );
        return <p key={index} className="text-gray-700 leading-relaxed my-3">{parts}</p>;
      }

      return null;
    });
  };

  return <div className="prose max-w-none">{renderContent()}</div>;
};

export default MarkdownRenderer;
