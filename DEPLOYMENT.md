# 🚀 Deployment Guide - AI Fitness Coach

Complete guide to deploy the AI Fitness Coach app to Vercel, Netlify, or other platforms.

## Vercel Deployment (Recommended)

Vercel is the official Next.js deployment platform and offers the best performance.

### Prerequisites
- GitHub, GitLab, or Bitbucket account with your code pushed
- Vercel account (free tier available)

### Step-by-Step Guide

#### 1. Prepare Your Repository

Make sure your code is pushed to GitHub:
```bash
git add .
git commit -m "Initial commit: AI Fitness Coach"
git branch -M main
git remote add origin https://github.com/yourusername/ai-fitness-coach.git
git push -u origin main
```

#### 2. Create Vercel Account

1. Visit https://vercel.com/signup
2. Sign up with GitHub (recommended for easiest integration)
3. Authorize Vercel to access your GitHub

#### 3. Import Your Project

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your `ai-fitness-coach` repository
4. Click "Import"

#### 4. Configure Environment Variables

1. In Vercel dashboard, go to **Settings → Environment Variables**
2. Add the following variables:

| Variable Name | Value |
|---------------|-------|
| `NEXT_PUBLIC_OPENAI_API_KEY` | Your OpenAI API key |
| `NEXT_PUBLIC_ELEVENLABS_API_KEY` | Your ElevenLabs API key |
| `NEXT_PUBLIC_REPLICATE_API_TOKEN` | Your Replicate API token |

**Important:** These are public variables (NEXT_PUBLIC prefix) meaning they'll be visible in the browser. For production, consider using a backend to hide sensitive keys, but for this app, it's fine.

3. Click "Save"

#### 5. Deploy

1. Click the "Deploy" button
2. Wait for deployment to complete (usually 1-2 minutes)
3. Once complete, you'll get a live URL

#### 6. Test Your Deployment

1. Click the provided URL
2. Fill out the fitness form
3. Test the "Generate My Fitness Plan" feature
4. Verify all features work (PDF export, theme toggle, etc.)

### Custom Domain (Optional)

1. Go to your project **Settings → Domains**
2. Add your custom domain
3. Follow DNS configuration instructions
4. Domain will be active within 24 hours

## Netlify Deployment

Alternative platform for deploying Next.js apps.

### Step-by-Step Guide

#### 1. Install Netlify CLI

```bash
npm install -g netlify-cli
```

#### 2. Login to Netlify

```bash
netlify login
```

This will open your browser for authentication.

#### 3. Initialize Netlify Project

```bash
cd fitness
netlify init
```

Select "Create & configure a new site" and follow prompts:
- Team: Select your team
- Site name: Give it a name (e.g., `ai-fitness-coach`)

#### 4. Configure Build Settings

Create `netlify.toml` in root directory:

```toml
[build]
command = "npm run build"
publish = ".next"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200

[env]
NEXT_PUBLIC_OPENAI_API_KEY = "your_key"
NEXT_PUBLIC_ELEVENLABS_API_KEY = "your_key"
NEXT_PUBLIC_REPLICATE_API_TOKEN = "your_token"
```

#### 5. Deploy

```bash
netlify deploy --prod
```

#### 6. Add Environment Variables

1. Go to Netlify dashboard
2. Navigate to **Site settings → Build & deploy → Environment**
3. Add your API keys
4. Redeploy

## Docker Deployment

Deploy using Docker containers.

### Dockerfile

Create `Dockerfile` in root:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the app
RUN npm run build

# Expose port
EXPOSE 3000

# Start the app
CMD ["npm", "start"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_OPENAI_API_KEY=${NEXT_PUBLIC_OPENAI_API_KEY}
      - NEXT_PUBLIC_ELEVENLABS_API_KEY=${NEXT_PUBLIC_ELEVENLABS_API_KEY}
      - NEXT_PUBLIC_REPLICATE_API_TOKEN=${NEXT_PUBLIC_REPLICATE_API_TOKEN}
```

### Run with Docker

```bash
# Build
docker build -t ai-fitness-coach .

# Run
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_OPENAI_API_KEY=your_key \
  -e NEXT_PUBLIC_ELEVENLABS_API_KEY=your_key \
  -e NEXT_PUBLIC_REPLICATE_API_TOKEN=your_token \
  ai-fitness-coach
```

## AWS Amplify Deployment

### Prerequisites
- AWS account
- Your GitHub repository

### Steps

1. Go to AWS Amplify Console
2. Click "New app" → "Host web app"
3. Select GitHub and authorize
4. Select your repository
5. Click "Next"
6. In Environment variables, add:
   - `NEXT_PUBLIC_OPENAI_API_KEY`
   - `NEXT_PUBLIC_ELEVENLABS_API_KEY`
   - `NEXT_PUBLIC_REPLICATE_API_TOKEN`
7. Click "Save and deploy"

## Render Deployment

### Steps

1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
5. Add environment variables
6. Click "Create Web Service"

## Google Cloud Run

### Prerequisites
- Google Cloud account
- `gcloud` CLI installed

### Deployment

```bash
# Build and push to Google Cloud
gcloud run deploy ai-fitness-coach \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

## Troubleshooting Deployment

### Build Fails

**Error:** `Error: Cannot find module '@/types/fitness'`

**Solution:** Ensure `tsconfig.json` has correct path aliases:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### API Keys Not Working

**Error:** `401 Unauthorized` or API errors

**Solution:** 
- Verify environment variable names are exactly correct
- Ensure keys don't have extra spaces
- Check API key validity on provider websites
- Verify API account has credits/usage remaining

### White Screen on Load

**Error:** Blank page with no errors

**Solution:**
- Check browser console for errors (F12)
- Verify API keys are set
- Check network tab for failed requests
- Rebuild and redeploy

### Slow Performance

**Solution:**
- Enable caching headers in Next.js
- Optimize images with Next.js Image component
- Use CDN (included with Vercel)
- Monitor API response times

## Monitoring & Analytics

### Vercel Analytics

1. Go to project **Settings → Analytics**
2. Enable Web Vitals
3. View real-time metrics

### Error Tracking

1. **Settings → Integrations**
2. Connect Sentry for error tracking

## Continuous Deployment

### GitHub Actions (Automatic Deployment)

Vercel automatically deploys on push to main.

### Manual Deployment via GitHub

1. Make changes locally
2. Commit: `git commit -m "Feature: new fitness feature"`
3. Push: `git push origin main`
4. Vercel automatically builds and deploys

## Performance Optimization

### Pre-deployment Checklist

- [ ] All environment variables configured
- [ ] Build completes without errors
- [ ] All features tested locally
- [ ] Mobile responsiveness checked
- [ ] Dark mode working
- [ ] PDF export functional
- [ ] Voice features tested
- [ ] Image generation tested

### Production Tips

1. **Caching:** Use Next.js `revalidate` for ISR
2. **API Optimization:** Implement request deduplication
3. **Image Optimization:** Use Next.js Image component
4. **Monitoring:** Set up error tracking with Sentry
5. **Analytics:** Track user behavior with Vercel Analytics

## Cost Estimation

### Vercel (Recommended)
- **Free tier:** Perfect for hobby projects
- **Pro:** $20/month (for advanced features)

### ElevenLabs
- **Free:** 10,000 characters/month
- **Pro:** $11/month (up to 100,000 characters)

### OpenAI
- **Pay as you go:** ~$0.01-0.1 per plan generation
- **Monthly cost:** ~$10-50 depending on usage

### Replicate
- **Pay as you go:** ~$0.001-0.01 per image
- **Monthly cost:** ~$5-20 depending on usage

**Estimated Total:** $30-100/month for production use

## Support & Help

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **GitHub Issues:** Create issues in your repository

---

**Deployment Status:** ✅ Ready to Deploy
**Estimated Time:** 15-30 minutes
