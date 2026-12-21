# pramod19workspace.github.io

This is my portfolio website: https://pramod19workspace.github.io/

I'm learning DevOps and I put my projects, skills and roadmap here as I go. The practice work itself is in my [devops-learning](https://github.com/pramod19workspace/devops-learning) repo.

## How it's built

Just plain HTML and CSS, plus a tiny bit of JavaScript for the dark/light button. No build step, nothing to install. It runs on GitHub Pages.

The theme follows your device setting by default, and if you click the button it remembers what you picked.

## Files

- `index.html` has the page content
- `assets/style.css` has the styles and both themes
- `assets/main.js` is the dark/light toggle
- `assets/favicon.svg` is the icon

## Run it on my machine

```bash
git clone https://github.com/pramod19workspace/pramod19workspace.github.io.git
cd pramod19workspace.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000 in the browser.

## How I change things

I don't edit `main` directly, because that's the live site. I make a branch, change the files, check it locally, open a pull request and merge it once I'm happy. GitHub Pages then updates the site in a minute or two.
