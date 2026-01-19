# 📝 Detailed Customization Guide

This guide walks you through every customization point in the Testimonial Creator template.

## 🎯 Essential Customizations (Required)

### 1. Questions & Constants (`src/constants.ts`)

This file contains all the main content you'll need to customize.

#### Update Questions

Replace the placeholder questions with ones relevant to your community/product:

```typescript
export const QUESTIONS = [
  {
    id: 1,
    question: "What was your situation before [YOUR PRODUCT]?",
    placeholder: "I was struggling with..."
  },
  // ... continue for all 5 questions
];
```

**Question Tips:**
- Question 1: Capture the "before" state or problem
- Question 2: Explore the transformation or change
- Question 3: Highlight community/product benefits
- Question 4: Get specific success moments or features
- Question 5: Open-ended for extra insights

#### Update Branding Constants

```typescript
// Replace with your logo URL (hosted on Imgur, Cloudinary, or in /public folder)
export const ROBOT_IMAGE_URL = "https://your-cdn.com/your-logo.png";

// Where users submit the final testimonial (could be Google Form, Typeform, etc.)
export const TESTIMONIAL_SUBMISSION_URL = "https://your-site.com/submit";

// Adjust character limit as needed
export const MAX_CHARACTERS = 1000;
```

### 2. AI Prompt Customization (`netlify/functions/generate-testimonial.js`)

The prompt (lines 43-115) determines how Claude writes testimonials. This is crucial for matching your brand voice.

#### Current Style
The template uses a casual, conversational style that feels authentic and human.

#### To Make it More Formal:
```javascript
const prompt = `You are helping craft professional testimonials that maintain authenticity while using polished language.

Transform the user's responses into a testimonial that:
- Uses complete, well-structured sentences
- Maintains professional tone throughout
- Focuses on measurable outcomes and specific benefits
- Follows a clear problem → solution → result structure

...
```

#### To Make it More Enthusiastic:
```javascript
const prompt = `You are helping create exciting, energetic testimonials that capture genuine enthusiasm.

Transform the user's responses into a testimonial that:
- Uses exclamation points naturally
- Includes emotive language
- Captures the excitement of discovery
- Highlights wow moments and transformations

...
```

#### Key Sections to Customize:

1. **Opening Instructions** (lines 43-45)
   - Define the overall tone and purpose

2. **What Makes It Real** (lines 47-52)
   - List the elements you want included

3. **Tone & Style Rules** (lines 59-71)
   - Define writing style constraints

4. **Structure Guidelines** (lines 73-93)
   - Set length, flow, and formatting

5. **Opening Variations** (lines 82-92)
   - Define how testimonials should start

### 3. Welcome Screen (`src/components/Welcome.tsx`)

Update the welcome screen to match your brand.

#### Line 16: Image Alt Text
```tsx
alt="Your Brand Name Logo"
```

#### Lines 22-27: Heading and Description
```tsx
<h1 className="text-4xl md:text-5xl font-black text-[#2D3748] mb-4 text-center tracking-tight">
  Share Your [BRAND NAME] Experience
</h1>

<p className="text-lg md:text-xl text-[#2D3748] mb-8 text-center font-medium">
  Answer 5 questions and we'll help you create an amazing testimonial
</p>
```

### 4. Results Screen (`src/components/Results.tsx`)

#### Line 113: Thank You Message
```tsx
<p className="text-[#2D3748] text-lg font-bold mb-4 text-center">
  Thank you so much for sharing! Your story helps others discover [BRAND] 🙏
</p>
```

#### Line 122: Submission Button Text
```tsx
Submit to [PLATFORM NAME]
```
or
```tsx
Paste in Our Community
```
or
```tsx
Share Your Testimonial
```

## 🎨 Optional Customizations

### 5. Color Scheme

The app uses a neobrutalist design with bold colors and heavy borders. To change the color scheme:

#### Main Colors Used:

- **Background**: `#D4E8F0` (light blue)
- **Primary Action**: `#FF6B35` (orange)
- **Text/Borders**: `#2D3748` (dark gray)
- **White**: `#FFFFFF`

#### To Change Colors:

1. Use Find & Replace across all files in `src/components/`
2. Replace hex codes systematically
3. Maintain contrast ratios for accessibility

**Example Color Schemes:**

**Purple & Gold:**
```
#D4E8F0 → #F3E8FF (light purple)
#FF6B35 → #F59E0B (gold)
#2D3748 → #1F2937 (dark gray)
```

**Green & White:**
```
#D4E8F0 → #ECFDF5 (light green)
#FF6B35 → #10B981 (emerald)
#2D3748 → #064E3B (dark green)
```

### 6. Typography

The app uses system fonts. To use custom fonts:

1. Add font import to `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;700;900&display=swap');
```

2. Update Tailwind config in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
    },
  },
},
```

### 7. Loading State Message (`src/App.tsx`)

Line 62-63 contains the loading message:

```tsx
<p className="text-2xl font-black text-[#2D3748] uppercase tracking-wider">
  Crafting Your Perfect Testimonial...
</p>
```

Customize this to match your brand voice.

### 8. Package Name (`package.json`)

Update the package name to your project name:

```json
{
  "name": "my-awesome-testimonial-creator",
  "version": "1.0.0",
  ...
}
```

## 🔧 Advanced Customizations

### Adding More/Fewer Questions

The app is built for 5 questions but can be adapted:

#### For 3 Questions:
1. Update `QUESTIONS` array in `constants.ts` (3 items)
2. Update `WizardAnswers` type in `types.ts`:
```typescript
export interface WizardAnswers {
  question1: string;
  question2: string;
  question3: string;
}
```
3. Update wizard logic in `Wizard.tsx` (line 28, 44, 51, 63)

#### For 7 Questions:
Follow the same pattern but add `question6` and `question7` to the type and state.

### Adding Analytics

Add event tracking to understand usage:

```typescript
// In Wizard.tsx, when user completes
const handleNext = () => {
  if (currentQuestion < 4) {
    setCurrentQuestion(currentQuestion + 1);
    // Track progression
    analytics.track('Question Completed', { questionNumber: currentQuestion + 1 });
  } else {
    onComplete(answers);
    analytics.track('Wizard Completed');
  }
};
```

### Custom Validation

Add custom validation in `Wizard.tsx`:

```typescript
const isCurrentAnswerEmpty = () => {
  if (currentQuestion === 4) {
    return false; // Question 5 is optional
  }
  const answer = answers[`question${currentQuestion + 1}` as keyof WizardAnswers];
  
  // Add minimum character requirement
  if (typeof answer === 'string' && answer.trim().length < 20) {
    return true;
  }
  
  return typeof answer === 'string' && answer.trim() === '';
};
```

### Multi-Language Support

To add multiple languages:

1. Create language files:
```typescript
// src/locales/en.ts
export const en = {
  welcome: {
    title: "Share Your Experience",
    subtitle: "Answer 5 quick questions...",
    button: "Get Started"
  },
  // ... more translations
};

// src/locales/es.ts
export const es = {
  welcome: {
    title: "Comparte Tu Experiencia",
    subtitle: "Responde 5 preguntas rápidas...",
    button: "Comenzar"
  },
  // ... more translations
};
```

2. Use a translation library like `react-i18next`

## 📋 Customization Checklist

Use this checklist to ensure you've customized everything:

### Essential (Must Do):
- [ ] Updated all 5 questions in `constants.ts`
- [ ] Changed `ROBOT_IMAGE_URL` to your logo
- [ ] Set `TESTIMONIAL_SUBMISSION_URL`
- [ ] Customized AI prompt in `generate-testimonial.js`
- [ ] Updated welcome screen heading
- [ ] Updated welcome screen description
- [ ] Updated results thank you message
- [ ] Updated submission button text
- [ ] Added `ANTHROPIC_API_KEY` to environment

### Recommended:
- [ ] Customized color scheme
- [ ] Updated package name
- [ ] Tested with sample answers
- [ ] Adjusted character limit if needed
- [ ] Updated image alt text

### Optional:
- [ ] Custom fonts
- [ ] Loading message customization
- [ ] Analytics integration
- [ ] Custom validation rules
- [ ] Multi-language support

## 🚀 Testing Your Customizations

Before deploying, test your customizations:

1. **Run locally:**
   ```bash
   npm run dev
   ```

2. **Test the full flow:**
   - Click "Get Started"
   - Answer all questions
   - Generate testimonial
   - Try editing the testimonial
   - Test the copy button
   - Click the submission link

3. **Test edge cases:**
   - Very short answers
   - Very long answers
   - Special characters
   - Empty optional question

4. **Build for production:**
   ```bash
   npm run build
   ```

If the build succeeds, you're ready to deploy!

## ❓ Common Questions

**Q: Can I use a different AI model?**
A: Yes! Update the model name in `generate-testimonial.js` line 125. See [Anthropic docs](https://docs.anthropic.com/) for available models.

**Q: Can I make questions optional?**
A: Yes! Update the validation logic in `Wizard.tsx` (line 43-49) to allow empty answers for specific questions.

**Q: How do I change the number of questions?**
A: See "Adding More/Fewer Questions" in the Advanced Customizations section above.

**Q: Can I add images to testimonials?**
A: Yes! You'd need to add an image upload component and update the generation logic. This requires more advanced React knowledge.

**Q: How much does it cost to run?**
A: Costs are primarily from Claude API usage. Each testimonial generation costs approximately $0.01-0.03 depending on length. Netlify hosting is free for reasonable usage.

---

Need more help? The codebase is well-commented with 🎨 markers showing customization points!
