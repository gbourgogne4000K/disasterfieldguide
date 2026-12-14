# Disaster Field Guide

A free operational guide for Rotary clubs that want to prepare for disasters and
respond on their own in the first hours: the first 72 hours, the club emergency
fund, cards for 27 types of disaster and ready-to-use forms.

This repository holds the guides (PDF and Markdown, in 16 languages) and the
source of the website.

> This is a work-in-progress edition. It does not commit Rotary International,
> The Rotary Foundation or any Rotary Action Group.

## The guides

Each guide has one folder per language. The PDF sits at the root of the language
folder and the chapters, as Markdown files, sit in its `chapters/` subfolder.

```
docs/guides/<guide>/<language>/<guide>-<language>.pdf
docs/guides/<guide>/<language>/chapters/*.md
```

| Guide | Languages |
|---|---|
| [Disaster Field Guide](docs/guides/disaster-field-guide/) | ar, bn, de, en, es, fr, hi, id, it, jp, ne, pt, sw, tl, tr, zh |
| [Disaster cards](docs/guides/disaster-cards/) (PDF only) | en, ne |
| [Community Economic Development](docs/guides/community-economic-development/) | en, fr |
| [Restarting the Local Economy](docs/guides/restarting-the-local-economy/) | en, fr |

The language codes follow the file names: `jp` is Japanese and `tl` is Filipino.
The Disaster Field Guide folders also hold a `toolbox.md` and, for most
languages, country cards in `chapters/countries/`.

## The website

The site is built with [MkDocs](https://www.mkdocs.org/) and the
[Material](https://squidfunk.github.io/mkdocs-material/) theme. It has no
tracking, no cookies and no database.

```bash
python -m pip install -r requirements.txt
python -m mkdocs serve      # preview at http://127.0.0.1:8000
python -m mkdocs build      # static site in ./site/
```

`netlify.toml` builds and publishes the site on Netlify.

## Feedback

Corrections and field experience feed the next edition: open an issue, or write
to the address given on the About page.

## Licence

[CC BY-NC 4.0](LICENSE): free to share and adapt for non-commercial use, with
credit to the author.
