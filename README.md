# ATAMNA Alaeddine · Portfolio

My personal site: who I am, what I work on, and my best public projects.

I'm an AI engineer (ENSIA, 2026). I build AI solutions, and I also build websites and mobile apps.

## What's inside

- **Hero:** a panel that cycles through a few things I built (AI, web and mobile), with a short sketch of the code for each.
- **About, skills and languages.**
- **Projects:** cards for my best repositories, with filters for AI and data, web and mobile, and algorithms.
- **Awards and talks:** national AI competition podiums and invited talks. Photos go in `assets/awards/` and are set in `js/awards.js`.
- **Path:** work and education.
- **Contact:** email, phone, LinkedIn and GitHub.

## Built with

Plain HTML, CSS and JavaScript. No build step.

- [GSAP](https://gsap.com) and ScrollTrigger for scroll-driven motion
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling
- Space Grotesk and Inter from Google Fonts

Motion respects `prefers-reduced-motion`, and the page stays fully readable if the animation libraries don't load. Light and dark follow the system theme.

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, pick **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then **Save**.

The site goes live at `https://alaeddineath.github.io/portfolio/` a minute or two later.

## Updating projects

Project cards come from the list at the top of `js/projects.js`, and awards from `js/awards.js`, so the site never hits GitHub's API limits. Edit that list and push.

## License

Code under the MIT License. The text and personal content are mine; please don't reuse them as your own.
