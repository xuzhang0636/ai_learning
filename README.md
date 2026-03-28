# AI Learning Site

A personal AI learning notes site built with [VitePress](https://vitepress.dev/), supporting Chinese/English bilingual content, auto-deployed to GitHub Pages.

## Quick Start

```bash
npm install
npm run docs:dev      # Start local dev server (hot reload)
npm run docs:build    # Build static site
npm run docs:preview  # Preview the built site locally
```

## How to Add a New Article

1. Create a Markdown file under `docs/ai-app-dev/` (English):

   ```markdown
   ---
   title: Your Article Title
   description: A brief description for SEO
   outline: deep
   ---

   # Your Article Title

   Content goes here...
   ```

2. Create the corresponding Chinese version under `docs/zh/ai-app-dev/` with the **same filename**.

3. Update `docs/.vitepress/config.mts` to add the article to both English and Chinese sidebars:

   ```ts
   // English sidebar (under '/ai-app-dev/')
   { text: 'Your Article Title', link: '/ai-app-dev/your-file-name' }

   // Chinese sidebar (under '/zh/ai-app-dev/')
   { text: '你的文章标题', link: '/zh/ai-app-dev/your-file-name' }
   ```

## How to Add a New Category

1. Create new directories:
   ```
   docs/deep-learning/
   docs/zh/deep-learning/
   ```

2. Add an `index.md` to each directory.

3. In `docs/.vitepress/config.mts`, add sidebar entries for both `/deep-learning/` and `/zh/deep-learning/`, and add nav links for both locales.

## Deployment

Push to the `main` branch — GitHub Actions will automatically build and deploy to GitHub Pages.

### First-Time Setup (Manual Step Required)

GitHub does not automatically enable GitHub Pages for a new repository. After pushing for the first time:

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. Push again (or re-run the workflow) to trigger deployment

Your site will be available at: `https://<your-username>.github.io/ai_learning/`

## Project Structure

```
docs/
├── .vitepress/
│   └── config.mts        # VitePress config (i18n, sidebar, search, dark mode)
├── index.md               # English homepage
├── ai-app-dev/            # AI Application Development (English)
│   ├── index.md           # Category index
│   └── *.md               # Articles
└── zh/                    # Chinese content
    ├── index.md           # Chinese homepage
    └── ai-app-dev/        # AI 应用开发 (Chinese)
        ├── index.md
        └── *.md
```

## Notes

- **Base path**: The site is configured with `base: '/ai_learning/'` in `config.mts`. If your repository has a different name, update this value to match.
- **User-level GitHub Pages** (`username.github.io` repo): Set `base: '/'` instead.
- The `base` path has no effect during local development — this is expected behavior.
