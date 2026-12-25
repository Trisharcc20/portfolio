# Trisha Chakrabarti · Presentation portfolio

An earlier portfolio that doubles as a slide presentation. The same page supports scrolling, keyboard navigation and timed playback.

[Current portfolio](https://trisha-professional-portfolio.vercel.app/) · [Current source](https://github.com/Trisharcc20/trisha-professional-portfolio)

## Preview

Run `python -m http.server 8000` from the project folder and open [localhost:8000](http://localhost:8000). The site uses plain HTML, CSS and JavaScript.

| Control | Action |
| --- | --- |
| Presentation Mode | Advance every 6.5 seconds |
| Left and right arrows | Move between sections, wrapping at the ends |
| Escape | Stop automatic playback |
| Theme toggle | Switch between light and dark styles |

[HTML](index.html) holds the content, [CSS](styles.css) defines the layout and [JavaScript](script.js) controls the timer, progress bar and navigation. To change the slide duration, update both the interval and the progress calculation in `startPresentation`.

[MIT license](LICENSE)
