import { WizardAnswers } from '../types';

export async function generateTestimonial(answers: WizardAnswers): Promise<string> {
  // Use Netlify function instead of Supabase
  const apiUrl = '/.netlify/functions/generate-testimonial';

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question1: answers.question1,
        question2: answers.question2,
        question3: answers.question3,
        question4: answers.question4,
        question5: answers.question5,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to generate testimonial');
    }

    const data = await response.json();
    return data.testimonial;
  } catch (error) {
    console.error('Error generating testimonial:', error);
    throw new Error('Failed to generate testimonial. Please try again.');
  }
}
