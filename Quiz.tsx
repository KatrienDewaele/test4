import React, { useState } from 'react';
import { Question } from '../types';
import { Check, X, HelpCircle } from 'lucide-react';

interface QuizProps {
  questions: Question[];
  onComplete: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const question = questions[currentQuestionIndex];

  const handleOptionSelect = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOption(optionId);
  };

  const handleCheckAnswer = () => {
    setIsAnswered(true);
    const option = question.options.find(opt => opt.id === selectedOption);
    if (option?.isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete();
    }
  };

  const currentOption = question.options.find(opt => opt.id === selectedOption);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 my-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <HelpCircle className="text-accent" />
          Hinge Questions
        </h3>
        <span className="text-sm text-slate-500">Vraag {currentQuestionIndex + 1} van {questions.length}</span>
      </div>

      <p className="text-lg font-medium text-slate-700 mb-6">{question.question}</p>

      <div className="space-y-3">
        {question.options.map((option) => {
          let optionClass = "w-full p-4 text-left border rounded-lg transition-all ";
          
          if (isAnswered) {
             if (option.isCorrect) {
                optionClass += "bg-green-50 border-green-500 text-green-800";
             } else if (selectedOption === option.id) {
                optionClass += "bg-red-50 border-red-500 text-red-800";
             } else {
                optionClass += "bg-slate-50 border-slate-200 opacity-60";
             }
          } else {
            if (selectedOption === option.id) {
                optionClass += "bg-sky-50 border-primary text-primary ring-1 ring-primary";
            } else {
                optionClass += "bg-white border-slate-200 hover:bg-slate-50";
            }
          }

          return (
            <button
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              disabled={isAnswered}
              className={optionClass}
            >
              <div className="flex justify-between items-center">
                <span>{option.text}</span>
                {isAnswered && option.isCorrect && <Check size={20} className="text-green-600" />}
                {isAnswered && !option.isCorrect && selectedOption === option.id && <X size={20} className="text-red-600" />}
              </div>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="font-semibold mb-1 text-sm text-slate-500">Feedback:</p>
            <p className="text-slate-700">
                {currentOption?.feedback}
            </p>
        </div>
      )}

      <div className="mt-6 flex justify-end">
        {!isAnswered ? (
          <button
            onClick={handleCheckAnswer}
            disabled={!selectedOption}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              selectedOption 
                ? 'bg-primary text-white hover:bg-secondary' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            Controleer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-secondary transition-colors"
          >
            {currentQuestionIndex < questions.length - 1 ? 'Volgende Vraag' : 'Afronden'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
