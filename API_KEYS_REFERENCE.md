# 🎯 API Keys Quick Reference Card

Print this or keep it open while setting up!

---

## **What You Need**

```
┌─────────────────────────────────────────────────────────────┐
│  REQUIRED (for core features)                              │
├─────────────────────────────────────────────────────────────┤
│  OpenAI API Key                                             │
│  🔗 https://platform.openai.com/account/api-keys            │
│  💵 FREE ($5 credits for new accounts)                      │
│  ⏱️  Takes: 2 minutes to get                                 │
│  🎯 Used for: Workout plans, diet plans, motivation        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  OPTIONAL (for voice feature)                              │
├─────────────────────────────────────────────────────────────┤
│  ElevenLabs API Key                                         │
│  🔗 https://elevenlabs.io/ → Account → API Keys            │
│  💵 FREE (10k chars/month tier)                            │
│  ⏱️  Takes: 3 minutes to get                                 │
│  🎯 Used for: Voice narration (🔊 button)                   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  OPTIONAL (for exercise/meal images)                       │
├─────────────────────────────────────────────────────────────┤
│  Replicate API Token                                        │
│  🔗 https://replicate.com/account                           │
│  💵 FREE (credits available)                                │
│  ⏱️  Takes: 2 minutes to get                                 │
│  🎯 Used for: AI images of exercises & meals               │
└─────────────────────────────────────────────────────────────┘
```

---

## **Getting Keys - Checklist**

### **OpenAI (REQUIRED)**
- [ ] Go to https://platform.openai.com/account/api-keys
- [ ] Sign up or login
- [ ] Click "Create new secret key"
- [ ] Copy the key (looks like: `sk-proj-abc123...`)
- [ ] Keep it in clipboard

### **ElevenLabs (OPTIONAL)**
- [ ] Go to https://elevenlabs.io/
- [ ] Sign up or login
- [ ] Click on "Account" (left sidebar)
- [ ] Go to "API Keys"
- [ ] Copy your API key
- [ ] Keep it in clipboard

### **Replicate (OPTIONAL)**
- [ ] Go to https://replicate.com/account
- [ ] Sign up or login
- [ ] Scroll to "API tokens"
- [ ] Copy the token
- [ ] Keep it in clipboard

---

## **Adding to `.env.local`**

**File Location:**
```
c:\Users\ANU R\Desktop\fitness\.env.local
```

**Format:**
```env
NEXT_PUBLIC_OPENAI_API_KEY=sk-proj-your_key_here
NEXT_PUBLIC_ELEVENLABS_API_KEY=your_key_here
NEXT_PUBLIC_REPLICATE_API_TOKEN=your_token_here
```

**Rules:**
- ✅ No quotes needed
- ✅ No extra spaces
- ✅ Keys should be complete (paste entire string)
- ✅ One key per line

---

## **Restart Server**

```bash
# Terminal command:
npm run dev

# Stop old server first (Ctrl+C)
# Then run above command
# Should see: "✓ Ready in XXXms"
```

---

## **Test Each Feature**

| Feature | Test | Verify |
|---------|------|--------|
| Plans | Fill form → "Generate" | See plan in 10-15s |
| Voice | Click 🔊 button | Hear narrator voice |
| Images | Scroll down | See exercise images |
| PDF | Click 📥 button | Download PDF file |
| Theme | Click 🌙 icon | Dark mode works |

---

## **Minimal Setup** (Just AI plans)

If you only want workout/diet plans:
1. Get OpenAI key only
2. Add to `.env.local`
3. Restart server
4. Done!

Other features work but skip gracefully.

---

## **Full Setup** (All features)

1. Get all 3 API keys
2. Add all 3 to `.env.local`
3. Restart server
4. All features enabled!

---

## **Copy-Paste Template**

Use this as your `.env.local` template:

```env
# OpenAI - Required
NEXT_PUBLIC_OPENAI_API_KEY=sk-proj-your_openai_key_here

# ElevenLabs - Optional (voice)
NEXT_PUBLIC_ELEVENLABS_API_KEY=your_elevenlabs_key_here

# Replicate - Optional (images)
NEXT_PUBLIC_REPLICATE_API_TOKEN=your_replicate_token_here
```

---

## **Troubleshooting**

| Problem | Solution |
|---------|----------|
| "API key not configured" | Copy FULL key (sometimes truncated) |
| Key starts with wrong prefix | Make sure you copied from right page |
| Server still says placeholder | Restart server (Ctrl+C, npm run dev) |
| Key looks wrong | Delete it, get a NEW key from source |
| Still not working | Check browser console (F12) for errors |

---

## **Support**

- Error messages? → See `ERROR_MESSAGES_GUIDE.md`
- Setup stuck? → See `API_SETUP_GUIDE.md`
- Need to test? → Use `FEATURE_TESTING_CHECKLIST.md`

---

**Time to complete:** 5-10 minutes total ⏱️

**Difficulty:** ⭐ Very Easy (copy-paste keys)

**Result:** Fully functional AI Fitness Coach app! 🎉
