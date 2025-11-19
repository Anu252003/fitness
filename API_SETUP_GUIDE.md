# 🔑 API Keys Setup Guide

Your AI Fitness Coach app is built and ready to go! But to activate all features, you need to add real API keys. Here's how:

## **⚡ Quick Start (5 minutes)**

### 1️⃣ **Get OpenAI API Key** (for workout & diet plans)

1. Go to: https://platform.openai.com/account/api-keys
2. Sign up or log in to your OpenAI account
3. Click **"Create new secret key"**
4. Copy the key (it looks like: `sk-proj-abc123xyz...`)
5. Save it somewhere safe

**✅ Free Credits:** New accounts get $5 free credits to test!

---

### 2️⃣ **Get ElevenLabs API Key** (for voice narration)

1. Go to: https://elevenlabs.io/
2. Click **"Sign Up"** and create an account
3. Go to **Account → API Keys** (left sidebar)
4. Copy your API key

**✅ Free Tier:** 10,000 characters/month free!

---

### 3️⃣ **Get Replicate API Token** (for image generation)

1. Go to: https://replicate.com/account
2. Sign up or log in
3. Scroll down to **"API tokens"**
4. Copy your API token

**✅ Free Credits:** New accounts get free credits!

---

## **📝 Update Your `.env.local` File**

Located at the root of your project (`c:\Users\ANU R\Desktop\fitness\.env.local`)

**Replace the placeholder values:**

```env
# Before (placeholders - doesn't work):
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
NEXT_PUBLIC_REPLICATE_API_TOKEN=your_replicate_api_token_here

# After (real keys - this works!):
NEXT_PUBLIC_OPENAI_API_KEY=sk-proj-your_actual_key_here
NEXT_PUBLIC_ELEVENLABS_API_KEY=your_elevenlabs_actual_key_here
NEXT_PUBLIC_REPLICATE_API_TOKEN=your_replicate_actual_token_here
```

---

## **🔄 Restart the Dev Server**

After updating `.env.local`:

1. **Stop the dev server** (press `Ctrl+C` in the terminal)
2. **Restart it:**
   ```bash
   npm run dev
   ```
3. The server will print: `✓ Ready in XXXms`

---

## **✅ Test Your Setup**

1. Open http://localhost:3000
2. Fill out the form and click **"Generate My Fitness Plan"**
3. You should see:
   - ✓ Personalized workout plan
   - ✓ Customized diet plan
   - ✓ Motivational quote
4. Click **"🔊 Play"** to test voice narration
5. Click **"📥 Export as PDF"** to download your plan

---

## **🆘 Troubleshooting**

### "OpenAI API key not configured"
- Copy the exact key from https://platform.openai.com/account/api-keys
- Make sure it starts with `sk-`
- Restart the dev server after updating `.env.local`

### "ElevenLabs API key is invalid"
- Check that you copied the key correctly from https://elevenlabs.io/account
- Ensure the dev server was restarted

### "Voice generation failed"
- Check your ElevenLabs account has credits/quota remaining
- View free tier limits at https://elevenlabs.io/pricing

### "Image generation is very slow"
- Replicate image generation takes 30-60 seconds
- Don't worry if the first request times out - try again
- Check your Replicate account at https://replicate.com/account

---

## **🚀 Next Steps**

Once everything works locally:

### **Deploy to Production**
1. Push code to GitHub
2. Deploy to Vercel (or similar platform)
3. Add environment variables in deployment settings:
   ```
   NEXT_PUBLIC_OPENAI_API_KEY=sk-...
   NEXT_PUBLIC_ELEVENLABS_API_KEY=...
   NEXT_PUBLIC_REPLICATE_API_TOKEN=...
   ```

---

## **📊 Feature Support by API Status**

| Feature | Requires | Status |
|---------|----------|--------|
| Personalized Workout Plan | OpenAI | ✓ Configured |
| Customized Diet Plan | OpenAI | ✓ Configured |
| Motivational Quote | OpenAI | ✓ Configured |
| Voice Narration | ElevenLabs | ⚠️ Needs Setup |
| Exercise Images | Replicate | ⚠️ Needs Setup |
| Meal Images | Replicate | ⚠️ Needs Setup |
| PDF Export | (Built-in) | ✓ Works |
| Dark Mode | (Built-in) | ✓ Works |
| Local Storage | (Built-in) | ✓ Works |

---

## **💡 Pro Tips**

- **Free Credits:** All three services offer free credits for new accounts
- **No Credit Card Required (initially):** OpenAI and ElevenLabs have free tiers
- **Budget:** For a hobby project, expect <$1/month if you use free tiers wisely
- **Keys are Secure:** Never commit `.env.local` to GitHub (it's in `.gitignore` already)

---

**Questions?** Check the component error messages - they now provide helpful guidance!
