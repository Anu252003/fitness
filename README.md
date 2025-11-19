# 💪 AI Fitness Coach - Personalized Workout & Diet Plans

An AI-powered fitness assistant built with Next.js that generates personalized workout and diet plans using OpenAI's GPT models. Includes voice generation, image creation, PDF export, and dark mode features.

## 🚀 Features

### User Profile
- **Comprehensive Input Form** - Collect user details:
  - Name, Age, Gender
  - Height & Weight
  - Fitness Goal (Weight Loss, Muscle Gain, Endurance, Flexibility, General Fitness)
  - Current Fitness Level (Beginner, Intermediate, Advanced)
  - Workout Location (Home, Gym, Outdoor)
  - Dietary Preferences (Vegetarian, Non-Vegetarian, Vegan, Keto)
  - Optional: Medical History & Stress Level

### AI-Powered Plan Generation
- **Workout Plan** - 7-day daily routines with:
  - Exercise names, sets, reps, and rest times
  - Detailed descriptions for each exercise
  - Day-specific notes
  - Progression plan for 4+ weeks
  
- **Diet Plan** - 7-day meals with:
  - Breakfast, lunch, dinner, and snacks
  - Calorie counts and macro breakdowns (protein, carbs, fats)
  - Hydration guide
  - Nutrition tips

- **Motivation Quote** - Personalized AI-generated quote for daily motivation

### Voice & Audio Features
- **Text-to-Speech (TTS)** - ElevenLabs API integration
  - Listen to your workout plan
  - Listen to your diet plan
  - High-quality natural voice

### Image Generation
- **AI-Generated Images** - Replicate API integration
  - Exercise demonstration images
  - Food/meal images
  - High-quality, professional imagery

### Export & Storage
- **PDF Export** - Download your complete plan as PDF
- **Local Storage** - Save plans on your device
- **Plan Regeneration** - Get new AI-generated plans anytime

### UI/UX Features
- **Dark/Light Mode** - Theme toggle with local storage persistence
- **Smooth Animations** - Framer Motion animations throughout
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Professional UI** - Tailwind CSS styling

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Frontend | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| AI APIs | OpenAI (GPT-3.5-turbo) |
| Image Gen | Replicate (Stable Diffusion) |
| Voice | ElevenLabs TTS |
| PDF Export | jsPDF |
| Icons | Lucide React |
| Deployment | Vercel (recommended) |

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- API Keys for:
  - [OpenAI API Key](https://platform.openai.com/api-keys)
  - [ElevenLabs API Key](https://elevenlabs.io/)
  - [Replicate API Token](https://replicate.com/account)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/ai-fitness-coach.git
cd ai-fitness-coach
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
NEXT_PUBLIC_REPLICATE_API_TOKEN=your_replicate_api_token_here
```

**How to get API keys:**

**OpenAI:**
1. Go to https://platform.openai.com/account/api-keys
2. Create a new API key
3. Copy and paste it into `.env.local`

**ElevenLabs:**
1. Sign up at https://elevenlabs.io/
2. Go to Account → API Keys
3. Copy your API key

**Replicate:**
1. Sign up at https://replicate.com/account
2. Get your API token from the account page
3. Copy it to `.env.local`

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### 5. Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
fitness/
├── app/
│   ├── api/
│   │   └── generate-image/
│   │       └── route.ts          # Image generation API endpoint
│   ├── layout.tsx                 # Root layout with header and theme
│   ├── page.tsx                   # Main page (form & results)
│   └── globals.css                # Global styles
├── src/
│   ├── components/
│   │   ├── UserForm.tsx           # User input form
│   │   ├── ResultsDisplay.tsx     # Results & plan display
│   │   └── ThemeToggle.tsx        # Dark/light mode toggle
│   ├── lib/
│   │   └── ai.ts                  # OpenAI & LLM functions
│   ├── types/
│   │   └── fitness.ts             # TypeScript interfaces
│   └── utils/
│       ├── storage.ts             # Local storage functions
│       └── pdf.ts                 # PDF export functions
├── public/                         # Static assets
├── .env.local                      # Environment variables (create this)
├── next.config.ts                  # Next.js configuration
├── tsconfig.json                   # TypeScript configuration
└── tailwind.config.ts              # Tailwind CSS configuration
```

## 🎯 How to Use

1. **Fill the Form** - Enter your personal details and preferences
2. **Generate Plan** - Click "Generate My Fitness Plan"
3. **View Results** - See your personalized workout and diet plans
4. **Listen to Plans** - Click volume buttons to hear your plans via TTS
5. **Export PDF** - Download your complete plan as a PDF
6. **Save Plan** - Store your plan in local storage
7. **Regenerate** - Get a new AI-generated plan anytime
8. **Toggle Theme** - Switch between dark and light modes

## 🔌 API Details

### OpenAI Integration
Uses GPT-3.5-turbo for generating:
- Personalized workout routines
- Customized meal plans
- Motivational quotes

### ElevenLabs (TTS)
Text-to-speech conversion for:
- Workout plan audio
- Diet plan audio
- Premium voice quality

### Replicate (Image Generation)
Stable Diffusion 2.0 for:
- Exercise demonstration images
- Food/meal photography
- High-quality outputs

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel settings
5. Deploy!

```bash
# Or deploy directly
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Connect your GitHub repository
2. Add build command: `npm run build`
3. Add publish directory: `.next`
4. Add environment variables
5. Deploy!

## 📊 Example Generated Plans

### Workout Plan Sample
```
Monday: Weight Training
- Barbell Squat: 4 sets x 6-8 reps, 120s rest
- Bench Press: 3 sets x 6-8 reps, 120s rest
- Lat Pulldown: 3 sets x 8-10 reps, 90s rest

Tuesday: REST DAY
Focus on recovery and hydration

Wednesday: Cardio + Core
...
```

### Diet Plan Sample
```
Monday - 2000 Calories
Breakfast: Eggs & Oatmeal (400 cal, 25g protein)
Lunch: Grilled Chicken Breast with Rice (500 cal, 40g protein)
Dinner: Salmon with Vegetables (450 cal, 35g protein)
Snacks: Protein Shake (150 cal, 25g protein)

Macros: 150g Protein | 250g Carbs | 67g Fats
```

## 🎨 Customization

### Modify Colors
Edit `tailwind.config.ts` to change the color scheme

### Change Models
Edit `src/lib/ai.ts` to use different OpenAI models (gpt-4, etc.)

### Adjust Prompts
Modify the prompt strings in `generateWorkoutPrompt()` and `generateDietPrompt()` for different outputs

## ⚙️ Configuration

### Environment Variables
- `NEXT_PUBLIC_OPENAI_API_KEY` - OpenAI API key
- `NEXT_PUBLIC_ELEVENLABS_API_KEY` - ElevenLabs API key
- `NEXT_PUBLIC_REPLICATE_API_TOKEN` - Replicate API token

### Dark Mode
Enabled by default if system preference is dark. Can be toggled with the theme button.

### Local Storage
Plans are saved in browser local storage with unique IDs and timestamps.

## 🐛 Troubleshooting

### Image Generation Not Working
- Check Replicate API token in `.env.local`
- Ensure your Replicate account has credits
- Check browser console for error messages

### Voice Not Playing
- Verify ElevenLabs API key
- Check API usage limits
- Test with a different browser

### API Errors
- Verify all API keys are correct and active
- Check API usage and rate limits
- Ensure sufficient API credits

## 📝 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)

## 🏆 Features Roadmap

- [ ] User authentication & saved account profiles
- [ ] Progress tracking and photo comparison
- [ ] Integration with fitness trackers (Apple Health, Fitbit)
- [ ] Community features (share plans, challenges)
- [ ] Video demonstrations for exercises
- [ ] Meal prep suggestions and shopping list
- [ ] Advanced analytics and insights
- [ ] Mobile app (React Native)

---

**Made with ❤️ by AI Fitness Coach Team**

If you find this project helpful, please give it a ⭐ on GitHub!
