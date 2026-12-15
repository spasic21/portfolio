# Aleksandar Spasic — Portfolio

**Live:** [spasic21.github.io/portfolio](https://spasic21.github.io/portfolio/)

![Portfolio preview](public/og-image.png)

My personal portfolio: projects, work history, and a way to get in touch.

## Design

The site is built around one idea, **The Navigator's Log**: a career read as a voyage. The hero plots past roles
as ports on a nautical chart, sections are numbered legs, and the work timeline is the route sailed. It's a quiet
nod to *One Piece*, kept to labels and small details so the content itself stays plain and easy to scan.

| Token   | Hex       | Use                     |
|---------|-----------|-------------------------|
| `abyss` | `#0A1420` | Page background         |
| `ink`   | `#0E1C2B` | Raised panels           |
| `gold`  | `#F2A93B` | The single accent       |
| `foam`  | `#E8E4D6` | Body text               |
| `teal`  | `#3FA6A0` | Links and data          |
| `rust`  | `#C5533B` | Rare emphasis, errors   |

Type is Clash Display (headings), General Sans (body) and JetBrains Mono (labels). All motion respects
`prefers-reduced-motion`.

## Stack

React 19 · Vite · Tailwind CSS v4 · GSAP · EmailJS · GitHub Pages

## Running locally

```bash
npm install
npm run dev
```

The contact form sends through [EmailJS](https://www.emailjs.com/). Create a `.env` in the project root:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The template receives `from_name`, `from_email`, `to_name` and `message`. Set the recipient address in the EmailJS
template itself, not from the client. Without these variables the rest of the site works, but the form will fail to send.

## Deploying

```bash
npm run deploy
```

Builds and publishes `dist/` to GitHub Pages. The deploy refuses to run unless you're on `main` with a clean
working tree, so the live site always matches `main`.

The link-sharing preview (`public/og-image.png`) is generated from `scripts/og-image.html`; the command to
regenerate it is in that file's header.

## Credits

*One Piece* © Eiichiro Oda / Shueisha. This site is a fan homage and is not affiliated with the series.
