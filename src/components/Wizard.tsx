import { useState } from 'react';
import { QUESTIONS } from '../constants';
import { WizardAnswers } from '../types';

interface WizardProps {
  onComplete: (answers: WizardAnswers) => void;
  onBack: () => void;
}

export function Wizard({ onComplete, onBack }: WizardProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<WizardAnswers>({
    question1: '',
    question2: '',
    question3: '',
    question4: '',
    question5: '',
  });

  const handleAnswerChange = (questionId: number, value: string) => {
    setAnswers({
      ...answers,
      [`question${questionId}`]: value,
    });
  };

  const handleNext = () => {
    if (currentQuestion < 4) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      onBack();
    }
  };

  const isCurrentAnswerEmpty = () => {
    if (currentQuestion === 4) {
      return false;
    }
    const answer = answers[`question${currentQuestion + 1}` as keyof WizardAnswers];
    return typeof answer === 'string' && answer.trim() === '';
  };

  const isLastQuestion = currentQuestion === 4;

  return (
    <div className="min-h-screen bg-[#D4E8F0] flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        <div className="bg-white border-4 border-[#2D3748] shadow-[8px_8px_0px_0px_rgba(45,55,72,1)] p-8 md:p-12">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[#FF6B35] font-bold text-lg uppercase tracking-wider">
                Question {currentQuestion + 1} of 5
              </span>
              <div className="flex gap-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`w-12 h-2 border-2 border-[#2D3748] ${
                      i <= currentQuestion ? 'bg-[#FF6B35]' : 'bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-[#2D3748] mb-6">
            {QUESTIONS[currentQuestion].question}
          </h2>
          <textarea
            value={answers[`question${currentQuestion + 1}` as keyof WizardAnswers] as string}
            onChange={(e) => handleAnswerChange(currentQuestion + 1, e.target.value)}
            placeholder={QUESTIONS[currentQuestion].placeholder}
            className="w-full h-48 p-4 text-lg border-4 border-[#2D3748] focus:outline-none focus:ring-4 focus:ring-[#FF6B35] resize-none font-medium text-[#2D3748]"
          />

          <div className="flex gap-4 mt-8">
            <button
              onClick={handlePrevious}
              className="flex-1 bg-white text-[#2D3748] font-bold text-lg py-3 px-6 border-4 border-[#2D3748] shadow-[4px_4px_0px_0px_rgba(45,55,72,1)] hover:shadow-[2px_2px_0px_0px_rgba(45,55,72,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={isCurrentAnswerEmpty()}
              className="flex-1 bg-[#FF6B35] hover:bg-[#FF5722] text-white font-bold text-lg py-3 px-6 border-4 border-[#2D3748] shadow-[4px_4px_0px_0px_rgba(45,55,72,1)] hover:shadow-[2px_2px_0px_0px_rgba(45,55,72,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#FF6B35] disabled:hover:shadow-[4px_4px_0px_0px_rgba(45,55,72,1)] disabled:hover:translate-x-0 disabled:hover:translate-y-0"
            >
              {isLastQuestion ? 'Generate My Testimonial' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
