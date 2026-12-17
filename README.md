# Solnixx Solutions website

A multi-page website in React, built with Next.js. It has no other dependencies.

## Run it on your computer

You need Node.js 20.9 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000

## Where to change things

| What | File |
| --- | --- |
| WhatsApp, email, address, CEO facts, menu | `src/data/site.js` |
| Courses | `src/data/courses.js` |
| Services | `src/data/services.js` |
| Projects | `src/data/projects.js`, with screenshots in `public/images/projects` |
| WhatsApp messages | `src/data/links.js` |
| Page text | `src/app/<page>/page.js` |
| Colors | top of `src/app/globals.css` |

A new course in `courses.js` gets its own card and page automatically.

## Put it online

1. Set `url` in `src/data/site.js` to your live address. This turns on the sitemap and makes link previews work.
2. Run `npm run build`.
3. Upload everything inside the `out` folder to your web host. Vercel and Netlify can also build the project straight from a Git repository.

## Contact form

The site has no server. The form opens WhatsApp, or the visitor's email app, with the message already written. The visitor has to press send.

Fonts: Lexend and Figtree (SIL Open Font License). Icons: Lucide (ISC) and Simple Icons (CC0).
