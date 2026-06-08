# Deployment Guide — Verse2Impress on Render

> Complete step-by-step guide for deploying your Verse2Impress website to Render.com. No advanced technical knowledge required.

---

## What You'll Need

- A GitHub account (free at github.com)
- A Render account (free at render.com)
- Your Verse2Impress project files (this folder)
- About 20 minutes

---

## Step 1: Create a GitHub Repository

GitHub is where your code will live online. Render reads from GitHub to deploy your site.

1. Go to **github.com** and sign in (or create a free account)
2. Click the **"+"** icon in the top-right corner
3. Select **"New repository"**
4. Name it: `verse2impress` (or any name you like)
5. Set it to **Private** (recommended) or Public
6. **Do NOT** check "Add a README file" — we already have one
7. Click **"Create repository"**

### Upload your code to GitHub

**If you have Git installed on your computer:**

Open your terminal (Mac: Terminal app, Windows: Command Prompt or Git Bash) and run:

```bash
cd /path/to/your/verse2impress/folder

git init
git add .
git commit -m "Initial commit — Verse2Impress launch"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/verse2impress.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

**If you don't have Git:**

1. On your new GitHub repository page, click **"uploading an existing file"**
2. Drag and drop all your project files into the upload area
3. Scroll down and click **"Commit changes"**

---

## Step 2: Create a Render Account

1. Go to **render.com**
2. Click **"Get Started for Free"**
3. Sign up with your GitHub account (click "Sign up with GitHub") — this makes connecting your code much easier
4. Authorize Render to access your GitHub

---

## Step 3: Deploy on Render

1. After signing in to Render, click **"New +"** in the top-right
2. Select **"Web Service"**
3. Under "Connect a repository," find your `verse2impress` repo and click **"Connect"**

### Configure your deployment:

| Field | Value |
|---|---|
| **Name** | `verse2impress` (or your preferred name) |
| **Region** | Oregon (US West) — or choose closest to your customers |
| **Branch** | `main` |
| **Runtime** | `Node` |
| **Build Command** | `npm ci && npm run build` |
| **Start Command** | `npm start` |
| **Plan** | Free (to start) or Starter ($7/month for better performance) |

4. Scroll down to **"Environment Variables"** and add:

| Key | Value |
|---|---|
| `NODE_VERSION` | `20.11.0` |
| `NODE_ENV` | `production` |
| `NEXT_PUBLIC_SITE_URL` | `https://verse2impress.onrender.com` (use the URL Render gives you) |

5. Click **"Create Web Service"**

### Wait for the build:

Render will now build your site. This takes **3–7 minutes** for the first deployment.

You'll see a log output — this is normal! Watch for a message like:
```
✓ Ready in X seconds
```

When it says **"Live"** with a green dot, your site is deployed! 🎉

---

## Step 4: View Your Live Site

Click the URL at the top of your Render dashboard (it looks like `https://verse2impress.onrender.com`).

Your website is now live on the internet!

---

## Step 5: Connect a Custom Domain

To use your own domain (e.g., `verse2impress.com`) instead of the Render URL:

### Purchase a domain (if you haven't already):
- Namecheap.com (recommended — affordable, easy to use)
- Google Domains
- GoDaddy

### Add domain to Render:

1. In your Render dashboard, click on your web service (`verse2impress`)
2. Click **"Settings"** tab
3. Scroll down to **"Custom Domains"**
4. Click **"Add Custom Domain"**
5. Type in your domain: `verse2impress.com`
6. Click **"Save"**

### Point your domain to Render:

Render will show you some DNS records to add. Here's how:

1. Go to your domain registrar (Namecheap, GoDaddy, etc.)
2. Find **"DNS Settings"** or **"Manage DNS"** for your domain
3. Add the records Render shows you:
   - **Type:** `CNAME`
   - **Name/Host:** `@` or `www`
   - **Value:** The value Render provides (looks like `verse2impress.onrender.com`)
4. Save the DNS records

DNS changes take **15 minutes to 48 hours** to fully propagate worldwide. Usually it's quick (under an hour).

---

## Step 6: Enable SSL (HTTPS)

Render **automatically** enables SSL (the padlock icon in browsers) for custom domains. You don't need to do anything!

Once your domain is connected and DNS has propagated, visit:
`https://verse2impress.com` — the `https://` will work automatically.

---

## Step 7: How to Update Your Site

Every time you want to make changes to your website:

**If you're comfortable with Git:**
```bash
# Make your changes, then:
git add .
git commit -m "Description of what you changed"
git push
```

Render will automatically detect the push and redeploy your site in 3–5 minutes.

**Without Git:**
1. Go to your GitHub repository
2. Navigate to the file you want to change
3. Click the **pencil icon** (Edit)
4. Make your changes
5. Click **"Commit changes"**

Render will automatically redeploy.

---

## Troubleshooting

### Build fails
- Check the build logs in Render for red error messages
- Make sure all your files were uploaded to GitHub correctly
- Verify the Build Command is exactly: `npm ci && npm run build`

### Site loads but looks broken
- Check the browser console (Right-click → Inspect → Console) for errors
- Make sure `NEXT_PUBLIC_SITE_URL` is set correctly in Render environment variables

### Custom domain not working
- Wait up to 48 hours for DNS to propagate
- Double-check the CNAME record is set exactly as Render instructed
- Use [dnschecker.org](https://dnschecker.org) to see if DNS has updated

### Need help?
Email: hello@verse2impress.com

---

## Next Steps After Launch

1. **Set up Google Analytics** — Add `NEXT_PUBLIC_GA_MEASUREMENT_ID` to Render environment variables
2. **Connect Stripe** — Follow the Stripe setup guide in `README.md`
3. **Connect Shopify** — Follow the Shopify setup guide in `README.md`
4. **Submit to Google Search Console** — Help Google find your site faster
5. **Set up a custom email** — Use Google Workspace or Zoho Mail for `hello@verse2impress.com`

---

*Congratulations! Your Verse2Impress store is live. Wear the Word. Live the Verse.* ✦
