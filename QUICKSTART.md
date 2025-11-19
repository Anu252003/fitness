# Quick Start Guide - AI Fitness Coach

Get your AI Fitness Coach app up and running in 5 minutes!

## 1️⃣ Install Dependencies (2 minutes)

```bash
cd fitness
npm install
```

## 2️⃣ Get API Keys (1 minute each)

### OpenAI API Key
1. Go to https://platform.openai.com/account/api-keys
2. Click "Create new secret key"
3. Copy the key

### ElevenLabs API Key
1. Sign up at https://elevenlabs.io/
2. Go to Account → API Keys
3. Copy your key

### Replicate API Token
1. Sign up at https://replicate.com/account
2. Copy your API token from the account page

## 3️⃣ Configure Environment Variables (1 minute)

Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_OPENAI_API_KEY=sk-...your-key-here...
NEXT_PUBLIC_ELEVENLABS_API_KEY=...your-key-here...
NEXT_PUBLIC_REPLICATE_API_TOKEN=...your-token-here...
```

## 4️⃣ Run the App (instant)

```bash
npm run dev
```

Open http://localhost:3000 in your browser! 🎉

## 5️⃣ Test the Features

1. **Fill the Form** - Enter your fitness details
2. **Generate Plan** - Click "Generate My Fitness Plan"
3. **View Results** - See your personalized plans
4. **Try Features:**
   - Export PDF
   - Listen to plans (voice)
   - Toggle dark mode
   - Regenerate plans

## 🚀 Deploy to Vercel

### Option 1: One-Click Deploy
1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import your GitHub repo
4. Add environment variables
5. Deploy! ✨

### Option 2: CLI Deploy
```bash
npm i -g vercel
vercel
# Follow prompts
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📂 Project Files Overview

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main page (form & results UI) |
| `src/lib/ai.ts` | OpenAI API integration |
| `src/components/UserForm.tsx` | Input form component |
| `src/components/ResultsDisplay.tsx` | Results display component |
| `src/components/ThemeToggle.tsx` | Dark mode toggle |
| `app/api/generate-image/route.ts` | Image generation API |
| `src/utils/pdf.ts` | PDF export functionality |
| `src/utils/storage.ts` | Local storage management |

## 🔥 Key Features in 30 Seconds

✅ **AI-Powered Plans** - GPT-3.5 generates personalized workouts & diets
✅ **Voice** - Listen to your plans with ElevenLabs TTS
✅ **Images** - AI-generated exercise and meal images
✅ **PDF Export** - Download your plan
✅ **Dark Mode** - Eye-friendly theme toggle
✅ **Responsive** - Works on all devices

## 💡 Tips

- **First run?** Use example data to test features quickly
- **API issues?** Check browser console (F12) for error messages
- **Need help?** Check [README.md](./README.md) for full documentation
- **Want to improve?** Edit prompts in `src/lib/ai.ts`

## 📱 Mobile Testing

```bash
# Get your local IP
ipconfig getifaddr en0  # Mac/Linux
ipconfig              # Windows

# Access on phone via Wi-Fi
http://YOUR_IP:3000
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` again |
| "API Key invalid" | Check your `.env.local` file |
| "Build fails" | Delete `node_modules`, run `npm install` |
| "Port 3000 in use" | Use `npm run dev -- -p 3001` |

## 🎓 Next Steps

1. ✅ Get it running locally
2. 🚀 Deploy to Vercel
3. 📝 Share with friends
4. 🌟 Add features you want

## 📞 Need Help?

- Check [README.md](./README.md) for complete documentation
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
- Create an issue on GitHub

---

**You're all set! Happy fitness coaching! 💪**
