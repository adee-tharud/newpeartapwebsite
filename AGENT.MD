# PearTap project guidelines

## Theme and styling

- Style the site with Tailwind CSS. Use the palette in `src/themes/colors.css` as the source of truth for UI colors.
- Use theme utilities such as `bg-primary`, `text-secondary`, `text-ink`, `text-muted`, `text-inverse`, and `border-border`. Use Tailwind opacity modifiers and state variants with those tokens, such as `text-inverse/75`.
- Keep literal colors in the theme. Avoid hex, RGB, HSL, or named colors in component styles, arbitrary Tailwind values, and inline UI SVGs. Avoid Tailwind palette colors outside the project theme. The theme documents built-in `black` for the Figma shadow.
- Use `currentColor` for UI icons that inherit a theme color. Preserve the original colors in supplied artwork and video.
- When the design calls for a new UI color, define a named token in `src/themes/colors.css` before using it.

## Clean code

- Keep `src/App.tsx` focused on assembling the single-page site. Put page sections in `src/sections/`, shared UI in `src/components/`, structured copy and links in `src/content/`, and media in `src/assets/`.
- Keep section-specific markup and state close to the section that owns them. Reuse existing components and utilities when they fit. Extract shared pieces when they have a clear purpose or repeated use.
- Use descriptive names, focused components, semantic HTML, and minimal state. Keep changes scoped and remove imports or helpers made unused by the change.
- Run `npm run lint` and `npm run build` after code changes. Report any check failures that remain.
