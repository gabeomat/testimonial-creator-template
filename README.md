# 🎉 AI Testimonial Creator - Template

A beautiful, AI-powered testimonial generator that helps your community members create authentic, high-quality testimonials in minutes. This template is ready to customize for your brand and deploy to Netlify, Bolt, Replit, or any modern hosting platform.

## ✨ Features

- **Guided 5-Question Wizard** - Helps users articulate their experience through thoughtful prompts
- **AI-Powered Generation** - Uses Claude AI to transform raw answers into polished testimonials
- **Live Editing** - Users can refine the generated testimonial before submission
- **Character Counter** - Ensures testimonials meet your platform's requirements
- **Neobrutalist Design** - Bold, modern UI with customizable colors
- **Mobile Responsive** - Works perfectly on all devices
- **One-Click Deploy** - Ready for Netlify, Vercel, or other platforms

## 🚀 Quick Start

### Option 1: Deploy to Netlify (Recommended)

1. **Fork or clone this repository**
   ```bash
   git clone <your-repo-url>
   cd testimonial-creator-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Customize the content** (see Customization Guide below)

4. **Set up Netlify**
   - Create a [Netlify account](https://netlify.com)
   - Connect your repository
   - Add environment variable: `ANTHROPIC_API_KEY` (get from [Anthropic Console](https://console.anthropic.com))
   - Deploy!

### Option 2: Use with Bolt.new

1. Open [Bolt.new](https://bolt.new)
2. Upload this entire folder
3. Customize the files (see Customization Guide)
4. Add your `ANTHROPIC_API_KEY` as an environment variable
5. Deploy directly from Bolt

### Option 3: Use with Replit

1. Create a new Repl on [Replit](https://replit.com)
2. Import from GitHub or upload files
3. Customize the content
4. Add `ANTHROPIC_API_KEY` to Secrets
5. Run and deploy

### Option 4: Use with Claude Code

1. Clone the repository locally
2. Open in Claude Code
3. Run: `npm install` and `npm run dev` for local development
4. Deploy to Netlify when ready

## 🎨 Customization Guide

### 1. Update Questions & Branding

**File: `src/constants.ts`**

This is your main customization file. Update:

- `QUESTIONS` array - Replace with your own 5 questions
- `ROBOT_IMAGE_URL` - Your logo or mascot image
- `TESTIMONIAL_SUBMISSION_URL` - Where users submit their testimonial
- `MAX_CHARACTERS` - Character limit for testimonials

```typescript
export const QUESTIONS = [
  {
    id: 1,
    question: "Your custom question here?",
    placeholder: "Example answer..."
  },
  // ... 4 more questions
];
```

### 2. Customize AI Prompt

**File: `netlify/functions/generate-testimonial.js`**

Lines 37-115 contain the prompt that instructs Claude how to write testimonials. Customize this to match:
- Your brand voice and tone
- The type of testimonials you want (formal vs. casual, short vs. detailed, etc.)
- Specific elements you want included or avoided

### 3. Update Visual Branding

**File: `src/components/Welcome.tsx`**

Update the welcome screen:
- Main heading (line 23)
- Subtitle/description (line 26)
- Image alt text (line 16)

**File: `src/components/Results.tsx`**

Update the results screen:
- Thank you message (line 113)
- Button text for submission (line 122)

### 4. Customize Colors (Optional)

The app uses a neobrutalist design with these main colors:
- Background: `#D4E8F0` (light blue)
- Primary: `#FF6B35` (orange)
- Text/Borders: `#2D3748` (dark gray)

To change colors, search and replace these hex codes across all component files.

### 5. Update Package Info

**File: `package.json`**

Update:
- `name` - Your app name
- `version` - Your version

## 🔧 Environment Variables

You'll need to set these in your deployment platform:

| Variable | Description | Where to Get It |
|----------|-------------|-----------------|
| `ANTHROPIC_API_KEY` | Your Claude API key | [Anthropic Console](https://console.anthropic.com) |

### Setting Environment Variables:

**Netlify:**
1. Go to Site Settings → Environment Variables
2. Add `ANTHROPIC_API_KEY` with your key

**Bolt.new:**
1. Click the Settings icon
2. Add environment variable

**Replit:**
1. Go to Secrets tab
2. Add `ANTHROPIC_API_KEY`

## 📁 Project Structure

```
testimonial-creator-template/
├── src/
│   ├── components/
│   │   ├── Welcome.tsx      # Welcome screen
│   │   ├── Wizard.tsx       # Question wizard
│   │   └── Results.tsx      # Results display
│   ├── services/
│   │   └── claude.ts        # API service
│   ├── constants.ts         # 🎯 MAIN CUSTOMIZATION FILE
│   ├── types.ts             # TypeScript types
│   ├── App.tsx              # Main app component
│   └── index.css            # Global styles
├── netlify/
│   └── functions/
│       └── generate-testimonial.js  # 🎯 AI PROMPT CUSTOMIZATION
├── public/                  # Static assets
├── package.json
└── README.md               # This file
```

## 🎯 Files You MUST Customize

1. **`src/constants.ts`** - Questions, branding, URLs
2. **`netlify/functions/generate-testimonial.js`** - AI prompt (lines 37-115)
3. **`src/components/Welcome.tsx`** - Welcome screen text
4. **`src/components/Results.tsx`** - Thank you message and button text

## 💡 Tips for Great Testimonials

### Writing Good Questions

1. **Start with the problem** - What were they struggling with?
2. **Highlight the transformation** - What changed?
3. **Focus on feelings** - How do they feel now?
4. **Capture specifics** - What specific moment made a difference?
5. **Leave room for extras** - Optional 5th question for bonus insights

### Crafting Your AI Prompt

The prompt in `generate-testimonial.js` is crucial. Consider:
- **Tone**: Formal or casual? Professional or friendly?
- **Length**: Short and punchy or detailed and descriptive?
- **Structure**: Bullet points, paragraphs, or single flow?
- **Voice**: First person, third person, or narrative style?

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment Checklist

- [ ] Customized all questions in `constants.ts`
- [ ] Updated logo/image URL
- [ ] Set testimonial submission URL
- [ ] Customized AI prompt for your brand voice
- [ ] Updated welcome screen text
- [ ] Updated results screen text
- [ ] Added `ANTHROPIC_API_KEY` environment variable
- [ ] Tested locally with `npm run dev`
- [ ] Built successfully with `npm run build`

## 🤝 Support

Need help customizing? Here are some resources:
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Anthropic API Docs](https://docs.anthropic.com/)
- [Netlify Docs](https://docs.netlify.com/)

## 📄 License

MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## 🎨 Design Credits

Built with:
- **React** + **TypeScript** + **Vite**
- **Tailwind CSS** for styling
- **Claude AI** (Anthropic) for testimonial generation
- **Lucide React** for icons
- **Neobrutalism** design philosophy

---

**Made with ❤️ for creators who want to make testimonial collection effortless**

Ready to deploy? Start customizing `src/constants.ts` and you'll be live in minutes! 🚀
