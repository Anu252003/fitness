# ✅ Feature Testing Checklist

After setting up your API keys, use this checklist to verify all features work:

## **Pre-Flight Check**

- [ ] Updated `.env.local` with real API keys (not placeholders)
- [ ] Dev server restarted (`npm run dev`)
- [ ] Opened http://localhost:3000 in browser
- [ ] Page loads without errors

---

## **Core Features**

### **1. Form Submission**
- [ ] Fill out all form fields
  - Name: Enter your name
  - Age: 25
  - Gender: Select one
  - Height: 180 cm
  - Weight: 75 kg
  - Fitness Goal: Select one
  - Fitness Level: Select one
  - Workout Location: Select one
  - Dietary Preferences: Select one
  - Stress Level: Select one
  - Medical History: Leave blank or add info
- [ ] Click **"Generate My Fitness Plan"**
- [ ] Loading spinner appears
- [ ] Plan generates within 10-15 seconds

### **2. Workout Plan Display**
- [ ] "Motivation" tab shows motivational quote
- [ ] "Workout" tab shows:
  - [ ] Daily routines (7 days)
  - [ ] Each day has exercises listed
  - [ ] Exercise details visible (reps, sets, intensity)
- [ ] Can scroll through exercises
- [ ] Tab switching is smooth

### **3. Diet Plan Display**
- [ ] Click "Diet" tab
- [ ] Shows daily meal plans (7 days)
- [ ] Each day displays:
  - [ ] Breakfast, Lunch, Dinner, Snacks
  - [ ] Macros breakdown (Protein, Carbs, Fats)
  - [ ] Calories information
  - [ ] Tips for nutrition
- [ ] Hydration guide visible

### **4. Voice Features** ⚠️ Requires ElevenLabs API Key
- [ ] Look for **"🔊 Play"** button next to text sections
- [ ] Click button next to Workout text
- [ ] Voice narrator reads the plan (should hear audio)
- [ ] Volume controls appear
- [ ] Click **"Stop"** button stops playback
- [ ] Repeat for Diet and Motivation sections

**If not working:**
```
Error message will say: "ElevenLabs API key not configured"
Action: Go to https://elevenlabs.io/, get API key, add to .env.local
```

### **5. Image Generation** ⚠️ Requires Replicate API Token
- [ ] Scroll down to exercise section
- [ ] Look for placeholder image boxes next to exercises
- [ ] Images should load (might take 30-60 seconds first time)
- [ ] Scroll to diet section
- [ ] Meal images should appear as well
- [ ] Click images to open in full size

**If not working:**
```
- Check Replicate account has credits (free account gets credits)
- Images load slowly on first request (normal - takes 30-60s)
- No error message = API token is valid but generating
```

### **6. PDF Export**
- [ ] Click **"📥 Export as PDF"** button
- [ ] PDF downloads to your Downloads folder
- [ ] Open PDF file
- [ ] Check PDF contains:
  - [ ] User profile information
  - [ ] Workout plan with all days
  - [ ] Diet plan with meals
  - [ ] Macro breakdown
  - [ ] Nutrition tips
  - [ ] Date/time generated

### **7. Theme Toggle (Dark/Light Mode)**
- [ ] Click **"🌙"** (Moon icon) in top-right
- [ ] Page switches to dark mode
- [ ] Text is readable
- [ ] Colors look good
- [ ] Click **"☀️"** (Sun icon)
- [ ] Page switches back to light mode
- [ ] Preference persists on page reload

### **8. Local Storage / Save Plan**
- [ ] Generate a plan
- [ ] Refresh the page (F5 or Ctrl+R)
- [ ] Plan data should still be visible
- [ ] Click **"🔄 Regenerate"** to get a new plan
- [ ] Old plan is replaced

### **9. Error Handling**
- [ ] Clear API key from `.env.local` (make it invalid)
- [ ] Restart dev server
- [ ] Try to generate plan
- [ ] Should see helpful error message:
  ```
  "OpenAI API key not configured.
  To enable AI plan generation:
  1. Go to https://platform.openai.com/account/api-keys
  ..."
  ```

---

## **Performance Checks**

| Feature | Expected Time | Status |
|---------|---------------|--------|
| Form Load | <1 second | ✓ |
| Plan Generation | 10-15 seconds | ✓ |
| Voice Playback | Instant | ⚠️ |
| Image Generation | 30-60 seconds (first time) | ⚠️ |
| PDF Export | <2 seconds | ✓ |
| Page Navigation | <500ms | ✓ |

---

## **Browser Compatibility**

- [ ] Works on Chrome/Chromium
- [ ] Works on Firefox
- [ ] Works on Safari
- [ ] Works on Edge
- [ ] Mobile responsive (test on phone/tablet)

---

## **Common Issues & Fixes**

| Issue | Solution |
|-------|----------|
| "Loading..." never stops | OpenAI API key is invalid, check .env.local |
| Voice button not visible | ElevenLabs not configured (optional feature) |
| Images all say "Loading..." | Replicate token missing (optional feature) |
| PDF button doesn't work | jsPDF library loaded (should always work) |
| Dark mode colors look wrong | Hard refresh (Ctrl+Shift+R) to clear cache |
| Form won't submit | Check all fields are filled out |

---

## **Final Verification**

- [ ] All required features working (form, workout, diet, PDF, theme)
- [ ] Optional features working where API keys configured (voice, images)
- [ ] Error messages are helpful and actionable
- [ ] No console errors (open DevTools: F12)
- [ ] App is responsive on mobile
- [ ] Ready to share / deploy!

---

## **Next: Deployment**

Once all tests pass:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "AI Fitness Coach - fully functional with API keys"
   git push
   ```

2. **Deploy to Vercel**
   - Import your GitHub repo at https://vercel.com
   - Add environment variables in project settings
   - Deploy!

3. **Share Your Link**
   - Get live URL from Vercel
   - Share with friends / add to portfolio

---

**Need Help?** Check the error messages in the app - they now provide specific instructions!
