# Syed Arman Shah – Portfolio (React + Vite)

A React conversion of the original portfolio design, now focused on MERN full stack development.

## Run locally

```powershell
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## What's included

- Name/role updated to Syed Arman Shah, Full Stack Developer (MERN), Peshawar, 3 years experience
- 4 sample projects, backend-focused skills, brand identity removed
- Working "Get In Touch" button: scrolls to and focuses a professional contact form
- Contact form with **Send Message** (opens the visitor's email app with a prefilled message to bsyed0915@gmail.com) and **Schedule a Call** (prefilled meeting email)
- Real GitHub and LinkedIn icons/links in hero, projects, and contact sections
- Security: Content-Security-Policy meta, `rel="noopener noreferrer"` on external links, input validation/length limits, hidden honeypot field to discourage bots, and no third-party form backend storing data

## Where to edit content

- `src/components/Hero.jsx` — intro, location, experience, social links, photo/CV placeholder
- `src/components/About.jsx` — bio, stats, skills
- `src/components/Portfolio.jsx` — projects
- `src/components/Testimonials.jsx` — "What I Bring" strengths section
- `src/components/Contact.jsx` — email address and contact/scheduling behavior

Replace the placeholder avatar and CV link in `Hero.jsx` with your real assets (e.g. `src="/me.jpg"` and `href="/cv.pdf"` in `public/`). A true "send" without opening an email app would require a backend or a service like Formspree; the current solution is secure because it keeps all data on the visitor's device until they send it themselves.
