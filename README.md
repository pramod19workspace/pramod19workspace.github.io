# pramod19workspace.github.io

Personal portfolio site of Pramod, a DevOps learner building skills in public.

**Live site:** https://pramod19workspace.github.io/

It shows projects, skills (Learned / Practising / Next), the learning roadmap and contact links. It is part of my DevOps learning journey; the practice work lives in [devops-learning](https://github.com/pramod19workspace/devops-learning).

## Tech

- Plain HTML and CSS, with a small amount of JavaScript for the theme toggle
- Light/dark theme: follows the system setting, can be switched with the header button, and the choice is remembered in the browser
- No build step, no dependencies
- Hosted on GitHub Pages from the `main` branch

## Structure

```
index.html          page content
assets/style.css    styles and light/dark theme variables
assets/main.js      theme toggle
assets/favicon.svg  site icon
```

## Preview locally

```bash
git clone https://github.com/pramod19workspace/pramod19workspace.github.io.git
cd pramod19workspace.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly in a browser also works.

## Updating the site

Changes go through a branch and pull request so the live site only changes on merge:

1. Create a branch: `git switch -c my-change`
2. Edit `index.html` or the files in `assets/`, and preview locally
3. Commit and push the branch, then open a pull request against `main`
4. Merge the pull request; GitHub Pages publishes the new version within a minute or two
