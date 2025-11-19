# 🔍 Expected Error Messages & Solutions

This document shows what error messages you'll see during setup and how to fix them.

---

## **Scenario 1: Missing OpenAI API Key**

### **What You'll See:**
```
Error: OpenAI API key not configured.

To enable AI plan generation:
1. Go to https://platform.openai.com/account/api-keys
2. Create a new secret key
3. Add it to .env.local as NEXT_PUBLIC_OPENAI_API_KEY=sk-...
4. Restart the dev server
```

### **What To Do:**
1. ✅ Open https://platform.openai.com/account/api-keys
2. ✅ Click "Create new secret key"
3. ✅ Copy the key (looks like: `sk-proj-abc123...`)
4. ✅ Edit `.env.local`:
   ```env
   NEXT_PUBLIC_OPENAI_API_KEY=sk-proj-abc123...
   ```
5. ✅ Save file
6. ✅ Restart: `npm run dev`

### **Test It:**
- Fill form → Click "Generate My Fitness Plan"
- Should work now!

---

## **Scenario 2: Invalid OpenAI API Key**

### **What You'll See:**
```
Error: 401 Unauthorized
```
(App tries to generate plan but OpenAI rejects the key)

### **What To Do:**
1. ✅ Check your `.env.local` - key should start with `sk-`
2. ✅ Make sure you copied the FULL key (sometimes truncated by accident)
3. ✅ Go to https://platform.openai.com/account/api-keys
4. ✅ Create a NEW key if the old one might be wrong
5. ✅ Update `.env.local` with the new key
6. ✅ Restart: `npm run dev`

---

## **Scenario 3: Missing ElevenLabs API Key (Voice Feature)**

### **What You'll See:**
(When clicking the **🔊 Play** button)

```
ElevenLabs API key not configured.

To enable voice features:
1. Sign up at https://elevenlabs.io/
2. Copy your API key
3. Add it to .env.local as NEXT_PUBLIC_ELEVENLABS_API_KEY
4. Restart the dev server
```

### **What To Do:**
1. ✅ Go to https://elevenlabs.io/
2. ✅ Click "Sign Up" (or login if you have account)
3. ✅ Go to **Account** (left sidebar) → **API Keys**
4. ✅ Copy your API key
5. ✅ Edit `.env.local`:
   ```env
   NEXT_PUBLIC_ELEVENLABS_API_KEY=your_key_here
   ```
6. ✅ Save file
7. ✅ Restart: `npm run dev`

### **Test It:**
- Generate a plan
- Click **🔊 Play** button
- Should hear voice narration!

---

## **Scenario 4: Invalid ElevenLabs API Key**

### **What You'll See:**
(When clicking the **🔊 Play** button)

```
ElevenLabs API key is invalid or expired
```

### **What To Do:**
1. ✅ Go to https://elevenlabs.io/account/api-keys
2. ✅ Create a new API key
3. ✅ Update `.env.local` with new key
4. ✅ Restart: `npm run dev`

---

## **Scenario 5: No Replicate API Token (Image Generation)**

### **What You'll See:**
(When viewing exercise/meal details)

**No error message!** Images just won't appear.

You'll see: `Loading...` that never completes

### **What To Do:**
1. ✅ Go to https://replicate.com/account
2. ✅ Sign up or login
3. ✅ Scroll to "API tokens" section
4. ✅ Copy your API token
5. ✅ Edit `.env.local`:
   ```env
   NEXT_PUBLIC_REPLICATE_API_TOKEN=your_token_here
   ```
6. ✅ Save file
7. ✅ Restart: `npm run dev`

### **Test It:**
- Generate a plan
- Scroll to exercises section
- Images should load (takes 30-60 seconds first time)

---

## **Scenario 6: Slow Image Generation**

### **What You'll See:**
- Images stay on "Loading..." for 30-60 seconds
- Finally appear after long wait

### **What To Do:**
- **This is normal!** Replicate image generation takes time
- First request might timeout (async operation)
- Try again after waiting
- Should be faster next time (cache)

### **Tips:**
- Don't close the browser tab while loading
- Check browser console (F12) for any real errors
- If totally stuck, refresh page

---

## **Scenario 7: Connection/Network Error**

### **What You'll See:**
```
Failed to generate audio. Check console for details.
```
or
```
Failed to generate plan. Check network connection.
```

### **What To Do:**
1. ✅ Check internet connection
2. ✅ Make sure API is running (not down)
3. ✅ Check that keys are correct
4. ✅ Try again after a few seconds
5. ✅ Open DevTools (F12) → Console → look for actual error message

---

## **All Scenarios at a Glance**

| Problem | Error Message | Solution |
|---------|---------------|----------|
| No OpenAI key | "OpenAI API key not configured" | Get key from OpenAI website |
| Invalid OpenAI key | "401 Unauthorized" | Check key is complete, try new key |
| No ElevenLabs key | "ElevenLabs API key not configured" | Get key from ElevenLabs website |
| Invalid ElevenLabs key | "ElevenLabs API key is invalid" | Create new key on ElevenLabs |
| No Replicate token | Images won't load (no error) | Get token from Replicate website |
| Network issue | "Failed to generate..." | Check internet, try again |

---

## **How To Debug (F12 DevTools)**

1. **Open DevTools:**
   - Windows/Linux: `F12` or `Ctrl+Shift+I`
   - Mac: `Cmd+Option+I`

2. **Look at Console Tab:**
   - Type anything in form and submit
   - Watch console for error messages
   - Red errors = something's wrong
   - Orange warnings = just info

3. **Common Console Messages:**
   ```
   // Good - API key validation working
   "Replicate API token not configured. Get one at..."
   
   // Bad - Try/catch error
   "Error generating fitness plan: TypeError..."
   
   // Check Network Tab:
   // Look for failed requests (red X)
   // Check response: might show "invalid API key"
   ```

---

## **Testing Your Setup**

### **Before Adding Keys:**
1. Fill form
2. Click "Generate"
3. Should see: "OpenAI API key not configured" error
4. ✅ This is correct! Shows validation is working

### **After Adding Keys:**
1. Fill form
2. Click "Generate"
3. Should see plan after 10-15 seconds
4. ✅ This means everything works!

### **Testing Voice (After Adding ElevenLabs Key):**
1. Generate plan
2. Look for **🔊 Play** button next to text
3. Click button
4. Should hear narrator
5. ✅ This means voice works!

### **Testing Images (After Adding Replicate Token):**
1. Generate plan
2. Scroll to exercises
3. Look for image boxes
4. Should show images (slow first time)
5. ✅ This means images work!

---

## **Quick Fix Checklist**

If something's not working:

- [ ] Did I add a **real** API key (not placeholder text)?
- [ ] Did I **restart** `npm run dev` after editing `.env.local`?
- [ ] Is my key formatted correctly? (check for quotes, spaces, etc.)
- [ ] Is my internet connection working?
- [ ] Did I copy the **entire** key? (sometimes truncated)
- [ ] Check browser console (F12) for detailed error

If still stuck:

1. Clear all keys from `.env.local`
2. Restart `npm run dev`
3. Try one feature at a time
4. Add keys one by one
5. Test after each addition

---

**Good luck! These error messages are designed to help you fix issues fast.** 🎯
