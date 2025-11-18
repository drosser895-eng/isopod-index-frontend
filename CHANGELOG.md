# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2025-11-17

### Added

*   Initial project setup with React and Vite.
*   Core layout components: `Header`, `Footer`.
*   Basic routing with `react-router-dom` for Home, Catalog, Submit, Species Detail, and 404 pages.
*   Reusable UI components in `src/components/common`:
    *   `Input`, `Textarea`, `Select`, `Button` (with variants)
    *   `Modal` (with accessibility features)
    *   `Tooltip` (with hover/focus functionality)
    *   `LoadingSpinner` (for data fetching indication)
    *   `ScrollToTopButton` (for improved navigation)
    *   `ErrorBoundary` (for robust error handling)
*   `Catalog` page with mock data, `Card` component, and client-side search/filter functionality.
*   `Submit` page with a form using common input components.
*   `SpeciesDetailPage` with mock data.
*   Global CSS variables for consistent styling (`src/styles/variables.css`).
*   Comprehensive project `README.md`.
*   Common components `README.md` for detailed usage.
*   Project governance files: `CONTRIBUTING.md`, `LICENSE`, `CODE_OF_CONDUCT.md`, `SECURITY.md`.

### Changed

*   Refactored routing configuration to `src/router/index.tsx` for modularity.
*   Implemented code splitting and lazy loading for main routes (`React.lazy`, `Suspense`).
*   Implemented image lazy loading (`loading="lazy"`) for `Card` and `SpeciesDetailPage` images.
*   Configured `vite.config.ts` for bundle analysis using `rollup-plugin-visualizer`.
*   Implemented font optimization best practices (`font-display: swap`) in `src/styles/variables.css`.
*   Refactored CSS structure: `App.css` for global layout, removed generic button styles from `index.css`.

### Fixed

*   Resolved initial project creation issues by manual setup.

### Removed

*   Generic button styles from `index.css` to prevent conflicts and improve modularity.
