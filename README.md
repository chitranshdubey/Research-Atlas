# Research Atlas

**A curated guide to landmark AI research papers, summarised in plain English.**

Research Atlas helps newcomers read primary AI research. Each paper has a simplified summary, a note on why it matters, a difficulty level and a link to the original publication. Readers can follow a guided path, compare papers, copy citations and keep a personal reading list.

> Independent academic project by **Chitransh Dubey**
> B.Tech CSIT (2026), KIET Group of Institutions, Roll No. 2630BTECH2095
> Assignment: *Build an AI research website (in the style of Microsoft Research, OpenAI, etc.) and publish it on GitHub.*

**Live site:** `https://<your-username>.github.io/<repository-name>/` (add after enabling GitHub Pages)

## Features

| Feature | Description |
| --- | --- |
| Guided reading path | A four-paper order for beginners |
| Paper library | 12 landmark papers across Language, Vision and Learning |
| Search and filters | Search by title, author, topic or idea; press `/` to focus search |
| Side-by-side comparison | Compare any two papers in a dialog |
| Citations | One-click BibTeX copy |
| Reading list | Save papers, then export the list as a text file |
| Timeline | Auto-generated chronology of the collection |
| Themes | Light and dark mode with the choice remembered |
| Accessibility | Keyboard navigation, skip link, labelled controls, reduced-motion support |
| Responsive and printable | Works on phones, tablets and desktops, with a print stylesheet |

## Tech stack

HTML5, CSS3 (custom properties, Grid, Flexbox) and vanilla JavaScript (ES2020). No frameworks, build step or dependencies.

## Project structure

```
index.html   Page structure and metadata
styles.css   Design tokens, layout, themes, print styles
app.js       Paper data and all interactive behaviour
404.html     Custom not-found page for GitHub Pages
README.md    Project documentation
LICENSE      MIT licence
```

## Run locally

Open `index.html` in any modern browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy with GitHub Pages

1. Create a public repository, for example `research-atlas`.
2. Upload every file in this folder to the repository root.
3. Open **Settings -> Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is available at the URL shown on the Pages screen.

## Adding or editing papers

Open `app.js` and add an object to the `papers` array:

```js
{ id: "short-id", title: "Paper title", authors: "A. Author et al.", first: "Author, A.",
  year: 2024, topic: "Language", level: "Beginner",
  simple: "One-sentence plain-English summary.",
  why: "Why this paper matters.",
  url: "https://arxiv.org/abs/XXXX.XXXXX" }
```

Filters, the timeline and the statistics update automatically. Colours and fonts are defined as variables at the top of `styles.css`.

## Sources and disclaimer

Every paper links to its original publication (arXiv or conference proceedings). Summaries are short simplified introductions for learning and do not replace the papers. This project is independent and is not affiliated with or endorsed by any organisation it links to.

## License

Released under the MIT License. See [LICENSE](LICENSE).
