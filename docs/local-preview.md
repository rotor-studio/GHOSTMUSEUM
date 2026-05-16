# Local Preview

## Quick start
Run the project locally:

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## What to review
- Home page with portada, manifiesto and estado vital.
- Admin page at `http://localhost:3000/admin` with local artwork form.
- Artwork cards and individual artwork pages.
- Torrent download from an artwork detail page.
- Styling, spacing and readability on desktop and mobile widths.
- CLI checks:

```bash
npm run museum -- validate
npm run museum -- survival-report
```

## If the page does not open
- Check that port `3000` is free.
- Confirm `npm install` completed correctly.
- Restart with `npm run dev`.
- If needed, build once with `npm run build`.
