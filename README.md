# Ruach AgroClimate website

A static website with no build step.

| File | What it holds |
| --- | --- |
| `index.html` | All page content, SEO tags and structured data |
| `styles.css` | Responsive styles |
| `script.js` | Mobile menu, copy-email buttons, scope-check form, scroll effects |
| `logo.png` | Logo and browser tab icon |

The overview film is embedded from LinkedIn, so the post must stay public.

## Publish with GitHub Pages

1. Create a repository on GitHub (public if you are on the free plan).
2. Choose **Add file > Upload files**, add all the files from this folder and commit.
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a few minutes the site appears at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## After the site is live

In `index.html`, change the `og:image` and `twitter:image` values from `logo.png` to the full address of the logo, so that social previews can find it. You can also fill in and uncomment the `canonical` link.
