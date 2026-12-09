# Abhishek Yadav — Official Website

A responsive, bilingual-ready static author website and blog for GitHub Pages.

## Files
- `index.html` — homepage, author introduction, book section and article listing
- `about.html` — author profile
- `article.html` — individual article page
- `articles.json` — article data
- `styles.css` — responsive design
- `script.js`, `article.js` — blog display logic

## Publish on GitHub Pages
1. Open your website repository on GitHub.
2. Upload all files and folders from this package to the repository's root (the same level as your current `index.html`).
3. If GitHub asks whether to replace an existing `index.html` or `styles.css`, do not overwrite until you have a backup of the old site.
4. Commit the uploaded files.
5. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select your main branch and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your existing Pages URL should serve the new site.

## Add an article
Open `articles.json` and add another object to the array. Use this structure:

```json
{
  "id": "unique-short-name",
  "title": "Your article title",
  "language": "English",
  "category": "History",
  "date": "2026-12-10",
  "excerpt": "A short summary for the homepage.",
  "content": [
    "First paragraph of your article.",
    "Second paragraph of your article."
  ]
}
```

Set `language` to exactly `English` or `Hindi`. Keep JSON syntax valid: use double quotes and commas between objects. The article URL will be `article.html?id=unique-short-name`.

## Personalize before publishing
- Replace `YOUR-EMAIL@example.com` in `index.html` with an email address you want public.
- Replace the Pothi homepage link with your exact book listing URL.
- Add your own photograph if desired; do not use a placeholder as your real portrait.
- Review the profile wording and article samples before making the site public.

This is a static site. It does not include a private admin dashboard or visitor-submission system; publishing is done by editing `articles.json` in GitHub.
