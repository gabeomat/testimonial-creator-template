import { useState } from 'react';
import { Welcome } from './components/Welcome';
import { Wizard } from './components/Wizard';
import { Results } from './components/Results';
import { generateTestimonial } from './services/claude';
import { WizardAnswers, Screen } from './types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [wizardAnswers, setWizardAnswers] = useState<WizardAnswers | null>(null);
  const [testimonial, setTestimonial] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleStart = () => {
    setCurrentScreen('wizard');
  };

  const handleWizardComplete = async (answers: WizardAnswers) => {
    setWizardAnswers(answers);
    setIsGenerating(true);

    try {
      const generatedTestimonial = await generateTestimonial(answers);
      setTestimonial(generatedTestimonial);
      setCurrentScreen('results');
    } catch (error) {
      alert('Failed to generate testimonial. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async () => {
    if (!wizardAnswers) return;

    setIsGenerating(true);
    try {
      const generatedTestimonial = await generateTestimonial(wizardAnswers);
      setTestimonial(generatedTestimonial);
    } catch (error) {
      alert('Failed to regenerate testimonial. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartOver = () => {
    setCurrentScreen('welcome');
    setWizardAnswers(null);
    setTestimonial('');
  };

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-[#D4E8F0] flex items-center justify-center p-4">
        <div className="bg-white border-4 border-[#2D3748] shadow-[8px_8px_0px_0px_rgba(45,55,72,1)] p-12 text-center">
          <div className="animate-spin w-16 h-16 border-4 border-[#2D3748] border-t-[#FF6B35] rounded-full mx-auto mb-4"></div>
          <p className="text-2xl font-black text-[#2D3748] uppercase tracking-wider">
            Crafting Your Testimonial...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {currentScreen === 'welcome' && <Welcome onStart={handleStart} />}
      {currentScreen === 'wizard' && (
        <Wizard onComplete={handleWizardComplete} onBack={handleBackToWelcome} />
      )}
      {currentScreen === 'results' && (
        <Results
          testimonial={testimonial}
          onRegenerate={handleRegenerate}
          onStartOver={handleStartOver}
        />
      )}
    </>
  );
}

export default App;
