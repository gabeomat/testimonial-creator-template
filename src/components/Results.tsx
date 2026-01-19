import { Copy, RotateCw, Home, ExternalLink, Edit } from 'lucide-react';
import { useState, useEffect } from 'react';
import { MAX_CHARACTERS, TESTIMONIAL_SUBMISSION_URL } from '../constants';

interface ResultsProps {
  testimonial: string;
  onRegenerate: () => void;
  onStartOver: () => void;
}

export function Results({ testimonial, onRegenerate, onStartOver }: ResultsProps) {
  const [copied, setCopied] = useState(false);
  const [editedTestimonial, setEditedTestimonial] = useState(testimonial);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setEditedTestimonial(testimonial);
    setIsEditing(false);
  }, [testimonial]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(editedTestimonial);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const characterCount = editedTestimonial.length;

  return (
    <div className="min-h-screen bg-[#D4E8F0] flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        <div className="bg-white border-4 border-[#2D3748] shadow-[8px_8px_0px_0px_rgba(45,55,72,1)] p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-black text-[#2D3748] mb-6 text-center">
            Your Testimonial
          </h2>

          <div className="mb-4">
            {!isEditing ? (
              <div className="bg-[#D4E8F0] border-4 border-[#2D3748] p-6 text-[#2D3748] text-lg leading-relaxed font-medium whitespace-pre-wrap min-h-[200px]">
                {editedTestimonial}
              </div>
            ) : (
              <>
                <label className="block text-[#2D3748] text-sm font-bold mb-2">
                  Edit your testimonial below:
                </label>
                <textarea
                  value={editedTestimonial}
                  onChange={(e) => setEditedTestimonial(e.target.value)}
                  className="w-full bg-[#D4E8F0] border-4 border-[#2D3748] p-6 text-[#2D3748] text-lg leading-relaxed font-medium resize-none focus:outline-none focus:ring-4 focus:ring-[#FF6B35] focus:ring-opacity-50"
                  rows={8}
                />
              </>
            )}
          </div>

          <div className="text-right mb-6">
            <span className={`font-bold text-sm ${
              characterCount > MAX_CHARACTERS ? 'text-red-600' : 'text-[#2D3748]'
            }`}>
              {characterCount}/{MAX_CHARACTERS} characters
            </span>
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="w-full bg-[#2D3748] hover:bg-[#1a202c] text-white font-bold text-xl py-4 px-8 border-4 border-[#2D3748] shadow-[6px_6px_0px_0px_rgba(255,107,53,1)] hover:shadow-[4px_4px_0px_0px_rgba(255,107,53,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider mb-4 flex items-center justify-center gap-3"
            >
              <Edit className="w-6 h-6" />
              Edit My Testimonial
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(false)}
              className="w-full bg-[#2D3748] hover:bg-[#1a202c] text-white font-bold text-xl py-4 px-8 border-4 border-[#2D3748] shadow-[6px_6px_0px_0px_rgba(255,107,53,1)] hover:shadow-[4px_4px_0px_0px_rgba(255,107,53,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider mb-4 flex items-center justify-center gap-3"
            >
              Done Editing
            </button>
          )}

          <button
            onClick={handleCopy}
            className="w-full bg-[#FF6B35] hover:bg-[#FF5722] text-white font-bold text-xl py-4 px-8 border-4 border-[#2D3748] shadow-[6px_6px_0px_0px_rgba(45,55,72,1)] hover:shadow-[4px_4px_0px_0px_rgba(45,55,72,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider mb-4 flex items-center justify-center gap-3"
          >
            <Copy className="w-6 h-6" />
            {copied ? 'Copied!' : 'Copy Testimonial'}
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <button
              onClick={onRegenerate}
              className="bg-white text-[#2D3748] font-bold text-lg py-3 px-6 border-4 border-[#2D3748] shadow-[4px_4px_0px_0px_rgba(45,55,72,1)] hover:shadow-[2px_2px_0px_0px_rgba(45,55,72,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <RotateCw className="w-5 h-5" />
              Regenerate
            </button>
            <button
              onClick={onStartOver}
              className="bg-white text-[#2D3748] font-bold text-lg py-3 px-6 border-4 border-[#2D3748] shadow-[4px_4px_0px_0px_rgba(45,55,72,1)] hover:shadow-[2px_2px_0px_0px_rgba(45,55,72,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Start Over
            </button>
          </div>

          {/* 🎨 CUSTOMIZE: Update thank you message and button text */}
          <div className="border-t-4 border-[#2D3748] pt-6">
            <p className="text-[#2D3748] text-lg font-bold mb-4 text-center">
              Thank you so much for sharing your experience! 🙏
            </p>
            <a
              href={TESTIMONIAL_SUBMISSION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#2D3748] hover:bg-[#1a202c] text-white font-bold text-lg py-3 px-6 border-4 border-[#2D3748] shadow-[4px_4px_0px_0px_rgba(255,107,53,1)] hover:shadow-[2px_2px_0px_0px_rgba(255,107,53,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider text-center flex items-center justify-center gap-2"
            >
              Submit Your Testimonial
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
