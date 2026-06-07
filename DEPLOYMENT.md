# 🚀 NexaWorks — Deployment Guide

## 🔑 Step 1: Google Gemini API Key (FREE — 1500 req/day)

1. **aistudio.google.com/apikey** par jaao
2. Google account se login karo
3. **"Create API Key"** click karo
4. Key copy karo — `AIzaSy...` se shuru hogi

---

## 🛠 Step 2: Local Setup

```bash
# 1. ZIP extract karo phir project folder mein jaao
cd nexaworks

# 2. Dependencies install karo
npm install

# 3. .env file banao (root mein — package.json ke saath)
# Windows:
echo REACT_APP_GEMINI_KEY=AIzaSy-YOUR_KEY > .env

# Mac/Linux:
echo "REACT_APP_GEMINI_KEY=AIzaSy-YOUR_KEY" > .env

# 4. Development server start karo
npm start
# → Browser mein http://localhost:3000 khulega
```

---

## 🌐 Step 3: Live Deploy (FREE)

### Option A — Netlify (Sabse Aasan ✅)

1. **netlify.com** → Sign up free
2. Dashboard → **"Add new site" → "Deploy manually"**
3. **`nexaworks/build`** folder drag & drop karo
4. Site live ho jaayegi! (URL: `yoursite.netlify.app`)

**API Key add karo Netlify mein:**
- Site Settings → **Environment Variables** → Add variable:
  - Key: `REACT_APP_GEMINI_KEY`
  - Value: `AIzaSy-YOUR_ACTUAL_KEY`
- Phir **Trigger deploy** karo → Done! ✅

### Option B — Vercel

```bash
npm install -g vercel
cd nexaworks
vercel
# Prompts follow karo
```
Vercel dashboard mein Environment Variables add karo (same as Netlify).

---

## 📁 Project Structure

```
nexaworks/
├── .env                    ← API key yahan (NEVER share/commit)
├── .env.example            ← Template
├── .gitignore              ← .env ko git se hide karta hai
├── src/
│   ├── App.js
│   ├── utils/
│   │   └── claude.js       ← Gemini API calls (function name same rakha)
│   ├── components/         ← Navbar, Hero, Services, etc.
│   └── pages/              ← MockInterview, ResumeBuilder, ATS, Fixer
└── build/                  ← Deploy ready folder
```

---

## ✏️ Customization

| Kya badalna hai | Kahan |
|---|---|
| Business name | `Navbar.js`, `Footer.js`, `index.html` |
| Contact details | `Contact.js`, `Footer.js` |
| Team members | `About.js` → TEAM array |
| Colors | `global.css` → `:root` variables |
| Services | `Services.js` → SERVICES array |

---

## 🐛 Common Errors

| Error | Fix |
|---|---|
| `API key missing` | `.env` file banao with `REACT_APP_GEMINI_KEY=...` |
| `400 Bad Request` | API key galat hai, dobara check karo |
| `429 Too Many Requests` | Free limit (1500/day) khatam, kal try karo |
| `npm not found` | nodejs.org se Node.js install karo |
| AI kaam nahi kar raha | `npm start` dobara run karo after `.env` change |

---

## 💡 Gemini Free Tier Limits

| Feature | Limit |
|---|---|
| Requests per day | **1,500 (FREE)** |
| Requests per minute | 15 |
| Model | gemini-1.5-flash (fast & smart) |
| Cost | **$0** |

Agar aur zyada chahiye → Google AI Studio mein paid plan upgrade karo.
