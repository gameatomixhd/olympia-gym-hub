<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Payment/brand accent colors live as semantic tokens in `src/styles.css` (e.g. `--whatsapp`, `--satispay`); use the token utilities in components instead of hardcoding hex values, so the palette stays themed.
- Import retouched gym photos as bundled assets so they remain portable when the site is exported to other hosts.
- Keep membership benefits and transfer-policy values in a browser-safe data module so the promotion and policy section share verifiable facts.
- Keep share-image tags on the leaf route and serve a 1200×630 panorama rendition from public so absolute custom-domain image URLs work on exported hosts.
- Keep the homepage shell and fixed header on `--container-site`, and inner content on `--container-site-content` with `site-inset`, so generous side margins can be adjusted consistently without narrowing buttons.
- Use `--container-site-media` for gym photo sections only, so larger images preserve the narrower text sections and generous outer margins.
- Store callback requests in Lovable Cloud through a validated server function, with an insert-only, database-validated fallback for static exports; reuse one request ID to avoid duplicates and never allow visitors to read, update or delete requests.

