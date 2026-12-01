# Contributing

Contributions, bug reports, and design/accessibility improvements are welcome!

## Development Workflow

1. Fork the repository and create a feature branch:
   ```bash
   git checkout -b feat/your-improvement
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run checks before opening a pull request:
   ```bash
   npm run lint
   npm run build
   ```

## Guidelines

- Keep the CSS lean and framework-free using CSS custom properties in `src/index.css`.
- Preserve keyboard navigation, screen-reader landmarks, `prefers-reduced-motion`, and WCAG AA contrast in both light and dark modes.
- Keep all personal content in `src/data/` — never hardcode persona details in components.
