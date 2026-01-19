# 🚀 Deployment Guide

Quick guides for deploying your testimonial creator to popular platforms.

## ☁️ Netlify (Recommended)

### Why Netlify?
- Free tier includes serverless functions (needed for API calls)
- Automatic HTTPS
- Continuous deployment from Git
- Easy environment variable management
- Built-in form handling

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select GitHub and choose your repository
   - Netlify will auto-detect the settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
     - Functions directory: `netlify/functions`

3. **Add Environment Variables**
   - In your Netlify site, go to Site settings → Environment variables
   - Add `ANTHROPIC_API_KEY` with your Claude API key from [console.anthropic.com](https://console.anthropic.com)

4. **Deploy!**
   - Click "Deploy site"
   - Your site will be live at `your-site-name.netlify.app`

### Custom Domain (Optional)
- Go to Domain settings → Add custom domain
- Follow DNS instructions from Netlify
- Free HTTPS certificate included

---

## ⚡ Vercel

### Why Vercel?
- Similar to Netlify
- Excellent React/Vite support
- Fast global CDN
- Serverless functions support

### Steps:

1. **Push to GitHub** (same as Netlify above)

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite settings

3. **Configure**
   - Framework Preset: Vite
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add `ANTHROPIC_API_KEY`

5. **Serverless Functions**
   - Move functions from `netlify/functions/` to `api/` folder
   - Update function format for Vercel (see below)

#### Convert Netlify Function to Vercel:

Create `api/generate-testimonial.js`:
```javascript
const fetch = require('node-fetch');

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { question1, question2, question3, question4, question5 } = req.body;
    
    // ... rest of your function logic
    
    return res.status(200).json({ testimonial });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
```

Update `src/services/claude.ts`:
```typescript
const apiUrl = '/api/generate-testimonial';
```

---

## 🎨 Bolt.new

### Why Bolt.new?
- No Git knowledge required
- Instant deployment
- Built-in code editor
- Great for quick prototypes

### Steps:

1. **Upload Project**
   - Go to [bolt.new](https://bolt.new)
   - Click "Upload" and select your entire project folder
   - Or drag and drop the folder

2. **Install Dependencies**
   - Bolt automatically runs `npm install`

3. **Add Environment Variable**
   - Click Settings/Environment icon
   - Add `ANTHROPIC_API_KEY`

4. **Preview & Deploy**
   - Click "Preview" to test
   - Click "Deploy" when ready
   - You'll get a live URL

### Tips:
- Make customizations directly in Bolt's editor
- Changes update in real-time
- Use the AI chat to help with code changes

---

## 🔄 Replit

### Why Replit?
- Browser-based development
- Collaborative editing
- Built-in secrets management
- Free hosting

### Steps:

1. **Create New Repl**
   - Go to [replit.com](https://replit.com)
   - Click "Create Repl"
   - Choose "Import from GitHub" or upload files

2. **Configure**
   - Replit usually auto-detects the setup
   - If not, set Run command: `npm run dev`

3. **Add Secrets**
   - Click the "Secrets" tab (lock icon)
   - Add `ANTHROPIC_API_KEY`

4. **Update for Replit**
   - Replit uses a different port handling
   - Update `vite.config.ts`:
   ```typescript
   export default defineConfig({
     server: {
       host: '0.0.0.0',
       port: 5173
     }
   })
   ```

5. **Deploy**
   - Click "Run"
   - Your app will be available at your Repl URL
   - Upgrade to Always On for 24/7 availability

---

## 💻 Claude Code + Netlify

### Why This Combo?
- Full local development control
- Easy Netlify deployment
- Perfect for customization

### Steps:

1. **Clone Locally**
   ```bash
   git clone <your-repo-url>
   cd testimonial-creator-template
   ```

2. **Install & Develop**
   ```bash
   npm install
   npm run dev
   ```

3. **Make Customizations**
   - Use Claude Code to help customize
   - Test locally at `localhost:5173`

4. **Deploy to Netlify**
   - Install Netlify CLI:
     ```bash
     npm install -g netlify-cli
     ```
   - Login:
     ```bash
     netlify login
     ```
   - Initialize:
     ```bash
     netlify init
     ```
   - Deploy:
     ```bash
     netlify deploy --prod
     ```

5. **Set Environment Variables**
   ```bash
   netlify env:set ANTHROPIC_API_KEY your-key-here
   ```

---

## 🐳 Docker Deployment

For those who prefer containerization:

### Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

### Create `.dockerignore`:
```
node_modules
.git
.env
```

### Build & Run:
```bash
docker build -t testimonial-creator .
docker run -p 5173:5173 -e ANTHROPIC_API_KEY=your-key testimonial-creator
```

---

## 🔑 Getting Your Anthropic API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Go to "API Keys" section
4. Click "Create Key"
5. Copy and save securely
6. Add billing information (Claude API is pay-as-you-go)

**Cost Estimates:**
- Each testimonial: ~$0.01-0.03
- 100 testimonials: ~$1-3
- 1000 testimonials: ~$10-30

---

## ✅ Post-Deployment Checklist

After deploying to any platform:

- [ ] Test the full flow (welcome → wizard → generate → results)
- [ ] Verify API calls work (check browser console for errors)
- [ ] Test on mobile devices
- [ ] Check HTTPS is working
- [ ] Verify submission link works
- [ ] Test with long and short answers
- [ ] Confirm character counter works
- [ ] Test copy-to-clipboard feature
- [ ] Share with a test user for feedback

---

## 🐛 Troubleshooting

### "API key not configured"
- **Issue**: Environment variable not set
- **Fix**: Add `ANTHROPIC_API_KEY` in platform's environment settings

### "Failed to generate testimonial"
- **Issue**: API call failing
- **Fix**: Check browser console, verify API key, check Anthropic account has credits

### "Functions not working"
- **Issue**: Serverless functions not deploying
- **Fix**: Verify functions are in correct folder (`netlify/functions/` or `api/` depending on platform)

### Build fails
- **Issue**: Dependencies or TypeScript errors
- **Fix**: Run `npm install` and `npm run build` locally to see specific errors

### CORS errors
- **Issue**: Frontend can't call backend
- **Fix**: Check CORS headers in function, ensure same domain

---

## 📊 Monitoring

### Track Usage:
- Netlify: Functions tab shows invocation count
- Anthropic Console: Usage dashboard shows API calls

### Analytics (Optional):
Add Google Analytics or Plausible:

```html
<!-- In index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🚀 You're Live!

Your testimonial creator is now deployed and ready to help collect amazing testimonials!

**Next Steps:**
- Share the URL with your community
- Monitor the first few testimonials
- Iterate on questions based on feedback
- Adjust AI prompt if testimonials need refinement

Happy testimonial collecting! 🎉
