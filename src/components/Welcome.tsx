import { ROBOT_IMAGE_URL } from '../constants';

interface WelcomeProps {
  onStart: () => void;
}

export function Welcome({ onStart }: WelcomeProps) {
  return (
    <div className="min-h-screen bg-[#D4E8F0] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white border-4 border-[#2D3748] shadow-[8px_8px_0px_0px_rgba(45,55,72,1)] p-8 md:p-12">
          {/* 🎨 CUSTOMIZE: Replace image alt text and update heading/description */}
          <div className="flex justify-center mb-8">
            <img
              src={ROBOT_IMAGE_URL}
              alt="Your Brand Logo"
              className="w-48 h-48 object-contain"
              crossOrigin="anonymous"
            />
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-[#2D3748] mb-4 text-center tracking-tight">
            Share Your Experience with [YOUR BRAND]
          </h1>

          <p className="text-lg md:text-xl text-[#2D3748] mb-8 text-center font-medium">
            Answer 5 quick questions and we'll help you craft an authentic testimonial
          </p>

          <button
            onClick={onStart}
            className="w-full bg-[#FF6B35] hover:bg-[#FF5722] text-white font-bold text-xl py-4 px-8 border-4 border-[#2D3748] shadow-[6px_6px_0px_0px_rgba(45,55,72,1)] hover:shadow-[4px_4px_0px_0px_rgba(45,55,72,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
