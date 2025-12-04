# Confusion Lab Webflow Embeds

This project hosts Webflow DevLink components on Vercel so they can be embedded everywhere and updated automatically when the source Webflow project changes.

## Key pieces

- **`devlink/`** – Auto-generated Webflow-to-React bundle. Use `pnpm extract-props` or `devlink sync` to refresh it.
- **`app/page.tsx`** – Friendly builder/previewer. Select a component, edit props, copy the iframe URL or code, and see the live preview with auto-height.
- **`app/embed/[component]`** – Each component lives at `/embed/ComponentName`. Query params map directly to props, and the iframe page tells the parent its height so embeds are scroll-free.
- **`scripts/extract-props.js`** – Parses the `.d.ts` definitions to keep the builder’s prop form in sync automatically.

## Getting started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. When you change DevLink components (run `pnpm webflow devlink sync` after editing in Webflow), regenerate the prop metadata:
   ```bash
   pnpm extract-props
   ```
   The build step runs this automatically before `next build`, so deployments stay in sync.

3. Start the dev server:
   ```bash
   pnpm dev
   ```
   - Visit `/` to use the builder/previewer.
   - Visit `/embed/ComponentName` to see the standalone embed page.

## Embedding components

Use the builder to configure props or construct the URL manually. Props are passed as query parameters, so strings, numbers, booleans, images, and variant dropdowns all flow through the query string to the underlying component.

Example:
```html
<iframe
  src="https://your-domain.vercel.app/embed/ProjectCard?title=My%20Project&year=2024"
  width="100%"
  frameborder="0"
  scrolling="no"
  style="border: none; overflow: hidden;"
></iframe>
<script>
  window.addEventListener("message", (e) => {
    if (e.data.type === "resize") {
      document.querySelector("iframe").style.height = e.data.height + "px";
    }
  });
</script>
```
When auto-height is enabled in the builder, it also adds the script above for you.

## Component workflows

- **Import (Webflow → Next)**: `devlink sync` pulls the latest Webflow components into `devlink/`. Run `pnpm extract-props` afterward so the builder knows about new props and defaults.
- **Export (Next → Webflow)**: Keep your manual `components/` folder (e.g., `components/Text.tsx`) aligned with what you publish back to Webflow; this workflow is separate and doesn’t interfere with the embedding surface.

## Deployment

1. Push to a Git provider.
2. Connect to Vercel (Next.js is auto-detected).
3. On each deploy, Vercel runs `pnpm build`, which regenerates props and compiles the app.
4. Use the stable `/embed/ComponentName` URLs across external sites; redeploying after a `devlink sync` keeps everything up to date.

## Troubleshooting

- If props don’t match, rerun `pnpm extract-props` after `devlink sync`.
- Auto-height uses `postMessage`; ensure the host page listens and applies `e.data.height` if you embed without the builder script.


