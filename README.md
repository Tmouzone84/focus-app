# Focus - Time Management PWA

A comprehensive productivity app with Pomodoro timer, task management, time blocking, habit tracking, focus mode, and analytics.

## 🚀 Quick Deploy (5 minutes)

### Step 1: Create GitHub Account (skip if you have one)
1. Go to [github.com](https://github.com)
2. Click "Sign up" and create a free account

### Step 2: Upload This Project to GitHub
1. Log into GitHub
2. Click the **+** icon (top right) → **New repository**
3. Name it `focus-app`
4. Keep it **Public**
5. Click **Create repository**
6. On the next page, click **"uploading an existing file"**
7. Drag ALL the files from this folder into the upload area
8. Click **Commit changes**

### Step 3: Deploy to Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** → **Continue with GitHub**
3. Authorize Vercel to access your GitHub
4. Click **Add New Project**
5. Find and select your `focus-app` repository
6. Click **Deploy**
7. Wait 1-2 minutes for it to build

### Step 4: Install on Your Phone

**iPhone:**
1. Open Safari (must be Safari, not Chrome)
2. Go to your Vercel URL (like `focus-app-abc123.vercel.app`)
3. Tap the Share button (square with arrow)
4. Scroll down and tap **"Add to Home Screen"**
5. Tap **Add**

**Android:**
1. Open Chrome
2. Go to your Vercel URL
3. Tap the three dots menu (top right)
4. Tap **"Add to Home screen"** or **"Install app"**
5. Tap **Add**

## ✅ Done!

Your app is now installed on your phone and works offline!

## 📁 Project Structure

```
focus-pwa/
├── public/
│   ├── favicon.svg      # Browser tab icon
│   ├── icon-192.png     # App icon (small)
│   └── icon-512.png     # App icon (large)
├── src/
│   ├── main.jsx         # Entry point
│   └── App.jsx          # Main app component
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Build config with PWA
└── README.md            # This file
```

## 🔧 Local Development (Optional)

If you want to run it locally:

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`

## 📱 Features

- ⏱️ **Pomodoro Timer** - 25/5/15 minute intervals
- ✅ **Task Management** - Add, complete, delete tasks with priorities
- 📅 **Time Blocking** - Visual daily schedule
- 🔥 **Habit Tracker** - Daily habits with streak counting
- 🎯 **Focus Mode** - Distraction-free fullscreen with ambient sounds
- 📊 **Analytics** - Weekly focus time stats

## 💡 Tips

- Use Focus Mode when you need zero distractions
- Set a task to "Focus On" before starting a Pomodoro
- Check Analytics weekly to see your productivity trends
