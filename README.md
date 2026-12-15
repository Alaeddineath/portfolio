# ATAMNA Alaeddine · Portfolio

My personal site: who I am, what I work on, and my best public projects.

AI and data science engineer (ENSIA, 2026). I build natural language interfaces for enterprise data, from named-entity recognition on French OLAP queries to hybrid deterministic and LLM pipelines.

## What's inside

- **Hero:** an animated example of my thesis work. A French question is typed, its entities light up, and a cube query is written from them.
- **About, skills and languages.**
- **Featured work:** the French assistant I built for Air Algérie, its 8-step pipeline, and the NER benchmark behind it.
- **Projects:** cards for my best repositories, with filters.
- **Awards and talks:** national AI competition podiums and invited talks. Photos go in `assets/awards/` and are set in `js/awards.js`.
- **Path:** work and education.
- **Contact:** email, LinkedIn and GitHub.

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
