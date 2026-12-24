# PHP Sessions & Cookies — Interactive Presentation

A beginner-friendly, single-page interactive presentation website explaining **Sessions & Cookies in PHP**. Built with plain **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks, no build process, and no backend required.

## Project Structure

```text
.
├── index.html   # Single-page 10-slide presentation markup
├── style.css    # Dark teal & emerald visual design + responsive layout
├── script.js    # Navigation, keyboard shortcuts, swipe gestures & presenter notes
└── README.md    # Usage and deployment guide
```

## Slides Included (10 Slides)

1. **Cover** — Sessions & Cookies: How PHP remembers users between requests
2. **The Problem** — HTTP is stateless
3. **Meet Cookies** — Browser storage, flow diagram, and `setcookie()`
4. **Meet Sessions** — Server storage, `PHPSESSID`, and data lookup diagram
5. **What's the Difference?** — Side-by-side comparison of Cookies vs Sessions
6. **Working with Sessions in PHP** — `session_start()` and `$_SESSION`
7. **Working with Cookies in PHP** — `setcookie()`, `$_COOKIE`, and before/after browser view
8. **Real-World Examples** — User login and shopping cart
9. **Security Matters** — `HttpOnly`, `Secure`, `SameSite`, `session_regenerate_id(true)`, and `password_hash()`
10. **Final Recap / Thank You** — Three key takeaways and Q&A

---

## How to Run Locally

### Option 1 — Open Directly
Double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox, Safari).

> **Note:** Google Fonts (`Barlow Condensed`, `Inter`, and `JetBrains Mono`) load when online. If offline, clean local fallback fonts are used automatically.

### Option 2 — Local Development Server (Optional)
Using Python:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

Or using VS Code: install the **Live Server** extension, right-click `index.html`, and click **Open with Live Server**.

---

## How to Navigate Between Slides

| Action | Control |
| --- | --- |
| Next slide | Click **Next**, press `→`, press `Space`, or **swipe left** on mobile |
| Previous slide | Click **Previous**, press `←`, press `Shift + Space`, or **swipe right** on mobile |
| Jump to first slide | Press `Home` |
| Jump to last slide | Press `End` |
| Jump to any slide | Click the progress dots at the bottom center |
| Toggle fullscreen | Click the fullscreen icon (top right) or press `F` |

---

## How to Use Presenter Notes

Presenter Notes stay hidden while presenting until you turn them on.

- Click the **Presenter Notes** button in the top-right corner, **or**
- Press **`N`** on your keyboard to toggle the notes drawer open or closed.
- Press **`Esc`** (or click `×`) to close the notes drawer.

Each slide includes three short cards: **What to say**, **Explain visual & code**, and **Presenter tip**.

---

## How to Upload to GitHub

1. Create a new empty repository on [GitHub](https://github.com/new) (for example: `php-sessions-cookies-deck`).
2. Open a terminal inside this project folder and run:

```bash
git init
git add index.html style.css script.js README.md
git commit -m "Add PHP Sessions & Cookies interactive presentation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/php-sessions-cookies-deck.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## How to Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New… → Project**.
3. Select your `php-sessions-cookies-deck` repository and click **Import**.
4. Leave the default settings:
   - **Framework Preset:** `Other`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** *(leave empty / root)*
5. Click **Deploy**.

Within seconds, Vercel will give you a live HTTPS URL that you can open from any laptop, tablet, or projector! Every future `git push` to `main` automatically updates the presentation.
