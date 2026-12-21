# pramod19workspace.github.io

My portfolio website: https://pramod19workspace.github.io/

I'm learning DevOps. The site shows what I know so far and what I'm learning next. My practice work is in the [devops-learning](https://github.com/pramod19workspace/devops-learning) repo.

## What it's made with

Plain HTML and CSS, and a bit of JavaScript for the dark and light button. There is nothing to install or build. It runs on GitHub Pages.

The theme follows your device setting. If you press the button, it remembers your choice.

## Files

- `index.html`: the page
- `assets/style.css`: the styles
- `assets/main.js`: the dark and light button
- `assets/favicon.svg`: the icon

## Run it locally

```bash
git clone https://github.com/pramod19workspace/pramod19workspace.github.io.git
cd pramod19workspace.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000 in the browser.

## Changing the site

`main` is the live site, so I don't edit it directly. I make a branch, change the files, check them locally and open a pull request. When I merge it, the site updates in a minute or two.
