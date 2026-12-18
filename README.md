# 🌐 Nikhil — Portfolio Website

A personal portfolio website built **from scratch with plain HTML, CSS and JavaScript** — no frameworks, no build tools. Perfect for learning how the web really works.

**Live site:** _(add your Vercel/Netlify URL here after deployment)_

---

## 📁 Folder Structure

```
portfolio/
├── index.html          ← the page itself (structure + content)
├── css/
│   └── style.css       ← all the styling (colors, layout, animations)
├── js/
│   └── script.js       ← all the interactivity (menu, effects, form)
├── images/             ← pictures used on the page
│   ├── about.jpg
│   ├── project-todo.jpg
│   ├── project-calculator.jpg
│   └── project-quiz.jpg
└── README.md           ← this file
```

**Why split files?** Each technology has one job: HTML = structure, CSS = looks, JS = behaviour. Keeping them separate makes code easy to find, debug and reuse.

---

## 🧰 Tech Stack

| Tech     | Role                                   |
| -------- | -------------------------------------- |
| HTML5    | Structure & content (semantic tags)    |
| CSS3     | Styling — Flexbox, Grid, variables, animations |
| JavaScript (ES6+) | Interactivity — DOM, events, IntersectionObserver, form validation |
| Git/GitHub | Version control                       |
| Vercel   | Deployment (hosting)                   |

---

## 💻 How to Run This Project Locally (VS Code)

1. Install **VS Code** → https://code.visualstudio.com
2. Install the **Live Server** extension (Extensions panel → search "Live Server" → Install)
3. Open this folder in VS Code: `File → Open Folder`
4. Right-click `index.html` → **Open with Live Server**
5. Your browser opens the site at `http://127.0.0.1:5500` — it reloads automatically when you save files

> No VS Code? You can also run `python3 -m http.server 8000` in the project folder and open `http://localhost:8000`.

---

## 🪜 The Steps We Followed (from zero to deployed)

1. **Plan** — choose sections: Hero, About, Skills, Projects, Contact
2. **Folder structure** — create `css/`, `js/`, `images/`
3. **HTML** — build the skeleton with semantic tags (`header`, `section`, `footer`)
4. **CSS** — style it with your chosen colors, make it responsive (works on mobile)
5. **JS** — add interactivity: mobile menu, typing effect, scroll animations, form validation
6. **Images** — generate and add illustrations for About and Projects
7. **Test locally** — open with a local server, check every screen size
8. **Git** — `git add .` → `git commit -m "message"` → `git push`
9. **Deploy** — publish on Vercel so anyone can visit your site with a public URL

---

## ✏️ How to Customize (make it yours!)

Search for `TODO` in `index.html` — every place you should update is marked:

- **Name & intro** → hero section and About section
- **Email** → `nikhil@example.com` (3 places: About, Contact, JS success message)
- **Social links** → GitHub / LinkedIn / Twitter URLs in the Contact section
- **Projects** → replace the 3 cards with your real projects + links
- **Skills** → edit the `data-level="90%"` values to match your real skill levels
- **Colors** → all 5 colors live in `css/style.css` under `:root` — change them once, they update everywhere

---

## 🚀 How to Deploy (summary)

1. Push the code to GitHub
2. Go to https://vercel.com → **Add New Project** → import your GitHub repo
3. Framework preset: **Other** (pure static site — no build step needed)
4. Click **Deploy** → you get a public URL like `your-site.vercel.app`
5. (Optional) add a custom domain in Vercel → Project Settings → Domains

---

## 📚 Concepts You Learned

- Semantic HTML & accessibility basics (`alt`, `aria-label`, labels)
- CSS custom properties (variables), Flexbox & Grid layouts
- Responsive design with media queries (mobile-first thinking)
- DOM selection & event listeners
- `IntersectionObserver` for scroll effects (performance-friendly)
- Form validation with regular expressions
- Git basics and deploying a static site
