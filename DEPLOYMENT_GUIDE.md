# ComplianceCorner - Deployment Guide

## 🚀 Deploy to Vercel via GitHub

### Prerequisites
- GitHub account: https://github.com/NeliswaNcama
- Vercel account (sign up with GitHub at https://vercel.com)
- Git installed on your computer

---

## 📋 Step-by-Step Deployment

### Step 1: Initialize Git Repository

Open PowerShell/Command Prompt and navigate to the project:

```bash
cd "C:\Users\Mtika\Downloads\Employee Compliance System\compliance-demo"
```

Initialize git and make first commit:

```bash
# Initialize git repository
git init

# Add all files (node_modules is excluded via .gitignore)
git add .

# Create first commit
git commit -m "Initial commit - ComplianceCorner demo"
```

---

### Step 2: Create GitHub Repository

**Option A: Via GitHub Website (Easier)**

1. Go to https://github.com/NeliswaNcama
2. Click **"New"** button (green button, top right)
3. Repository name: `compliancecorner-demo`
4. Description: `Employee Compliance System - Interactive Demo with Absa Branding`
5. **Keep it Public** (so Vercel can access it for free)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **"Create repository"**

**Option B: Via Command Line (if you have GitHub CLI)**

```bash
gh repo create compliancecorner-demo --public --source=. --remote=origin
```

---

### Step 3: Push to GitHub

After creating the repository on GitHub, you'll see commands like this:

```bash
git remote add origin https://github.com/NeliswaNcama/compliancecorner-demo.git
git branch -M main
git push -u origin main
```

**Copy and run these exact commands** from your GitHub repository page.

---

### Step 4: Deploy to Vercel

#### 4.1 Sign Up / Log In to Vercel

1. Go to https://vercel.com
2. Click **"Sign Up"** or **"Log In"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub account

#### 4.2 Import Project

1. From Vercel Dashboard, click **"Add New..."** → **"Project"**
2. Click **"Import"** next to `NeliswaNcama/compliancecorner-demo`
3. Vercel will auto-detect it's a Vite project

#### 4.3 Configure Project

**Project Settings:**
- **Framework Preset:** Vite (auto-detected)
- **Root Directory:** `./` (leave as default)
- **Build Command:** `npm run build` (auto-filled)
- **Output Directory:** `dist` (auto-filled)
- **Install Command:** `npm install` (auto-filled)

**Environment Variables:** None needed for this demo

#### 4.4 Deploy

1. Click **"Deploy"**
2. Wait 1-2 minutes for build to complete
3. Once done, you'll get a URL like: `https://compliancecorner-demo.vercel.app`

---

## ✅ Verification Checklist

After deployment, verify:

- [ ] Homepage loads with red gradient background
- [ ] "ComplianceCorner" title displays correctly
- [ ] Three role cards (Employee, Manager, Head of Compliance) visible
- [ ] Clicking a role logs you in
- [ ] Role switcher works (bottom-right floating button)
- [ ] Navigation between dashboards works
- [ ] Employee profiles load with 4 tabs
- [ ] All data displays correctly
- [ ] No console errors in browser DevTools

---

## 🔧 Troubleshooting

### Issue: Build fails on Vercel

**Solution:** Check build logs. Common causes:
- TypeScript errors → Run `npm run build` locally first
- Missing dependencies → Make sure `package.json` is committed

### Issue: Page shows 404 on refresh

**Solution:** This is fixed by `vercel.json` which handles SPA routing.
Make sure `vercel.json` was committed to git.

### Issue: Styles not loading

**Solution:** Check that `tailwind.config.js` and `postcss.config.js` are committed.

### Issue: Can't push to GitHub - Authentication error

**Solution:** Use Personal Access Token:
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select `repo` scope
4. Use token as password when pushing

---

## 🔄 Update Workflow (After Initial Deployment)

To push updates to the live site:

```bash
# 1. Make your changes
# 2. Add and commit
git add .
git commit -m "Description of changes"

# 3. Push to GitHub
git push

# 4. Vercel auto-deploys! (takes 1-2 minutes)
```

Vercel will **automatically redeploy** whenever you push to the `main` branch.

---

## 📱 Share Your Demo

Once deployed, share your URL:
```
https://compliancecorner-demo.vercel.app
```

Or set a custom domain in Vercel settings!

---

## 🎯 Quick Commands Reference

```bash
# Navigate to project
cd "C:\Users\Mtika\Downloads\Employee Compliance System\compliance-demo"

# Initialize git (first time only)
git init
git add .
git commit -m "Initial commit"

# Connect to GitHub (first time only)
git remote add origin https://github.com/NeliswaNcama/compliancecorner-demo.git
git branch -M main
git push -u origin main

# Future updates
git add .
git commit -m "Your commit message"
git push
```

---

## ✨ What's Deployed

Your deployment includes:
- ✅ ComplianceCorner branding
- ✅ Red gradient login page
- ✅ 3 role-based dashboards
- ✅ Employee profiles with 4 tabs
- ✅ Mock data (10 employees)
- ✅ Role switcher
- ✅ Absa brand colors throughout
- ✅ Fully responsive design

---

## 🔒 Repository Settings

**Recommended GitHub settings:**
- ✅ Public repository (required for free Vercel)
- ✅ Add description: "Employee Compliance System Demo"
- ✅ Add topics: `react`, `typescript`, `vite`, `compliance`, `demo`
- ✅ Enable Issues (for feedback)

---

## 📊 Vercel Features You Get (Free Tier)

- ✅ Automatic deployments from GitHub
- ✅ Preview deployments for pull requests
- ✅ HTTPS/SSL certificate (automatic)
- ✅ Global CDN (fast worldwide)
- ✅ 100GB bandwidth/month
- ✅ Unlimited team members

---

## 🎉 You're Done!

Your ComplianceCorner demo will be live at:
**https://compliancecorner-demo.vercel.app** (or similar)

Every time you push to GitHub, Vercel automatically updates the live site!

---

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- GitHub Docs: https://docs.github.com
- Vite Docs: https://vitejs.dev

**Your demo is production-ready and will work perfectly on Vercel! 🚀**
