# Isopod Index Frontend

Welcome to the Isopod Index, a community-driven web application for isopod enthusiasts! This platform aims to provide a comprehensive catalog of isopod species, detailed care information, and interactive features for collectors and researchers.

## Table of Contents

1.  [Project Overview](#project-overview)
2.  [Features](#features)
3.  [Technical Stack](#technical-stack)
4.  [Getting Started](#getting-started)
    *   [Prerequisites](#prerequisites)
    *   [Installation](#installation)
    *   [Running the Development Server](#running-the-development-server)
    *   [Building for Production](#building-for-production)
    *   [Bundle Analysis](#bundle-analysis)
5.  [Project Structure](#project-structure)
6.  [Contributing](#contributing)
7.  [License](#license)

## Project Overview

The Isopod Index is built to be a central hub for the isopod community. It allows users to:
*   Browse a searchable and filterable catalog of various isopod species.
*   View detailed information about each species, including care guides and morphs.
*   Submit new species or morphs to the index.
*   Engage with a community through features like naming challenges (future).

## Features

*   **Isopod Catalog:** Searchable and filterable list of isopod species.
*   **Species Detail Pages:** In-depth information for individual species.
*   **Community Submission Form:** For users to contribute new data.
*   **Responsive Design:** Optimized for various screen sizes.
*   **Accessibility:** Designed with WCAG guidelines in mind.
*   **Performance Optimizations:** Lazy loading for routes and images, font optimization, bundle analysis.
*   **Reusable UI Components:** A library of common components for consistent UI.

## Technical Stack

*   **Frontend:** React (with TypeScript)
*   **Build Tool:** Vite
*   **Routing:** React Router DOM
*   **Styling:** Pure CSS with CSS Variables
*   **Backend (Planned):** Firebase (Firestore, Authentication, Storage)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (LTS version recommended)
*   npm (comes with Node.js)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [repository-url]
    cd isopod-index-frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

To run the application in development mode:
```bash
npm run dev
```
This will start the Vite development server, usually accessible at `http://localhost:5173/`.

### Building for Production

To build the application for production:
```bash
npm run build
```
This command compiles the application into the `dist` directory.

### Bundle Analysis

To analyze the production bundle size and identify areas for optimization:
1.  Run the build command:
    ```bash
    npm run build
    ```
2.  Open the generated `dist/stats.html` file in your web browser.

## Project Structure

```
isopod-index-frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── styles/
│   │   │   │   ├── Button.css
│   │   │   │   ├── Input.css
│   │   │   │   ├── LoadingSpinner.css
│   │   │   │   ├── Modal.css
│   │   │   │   ├── Select.css
│   │   │   │   ├── Textarea.css
│   │   │   │   └── Tooltip.css
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── README.md
│   │   │   ├── Select.tsx
│   │   │   ├── Textarea.tsx
│   │   │   └── Tooltip.tsx
│   │   ├── Card.css
│   │   ├── Card.tsx
│   │   ├── FilterBar.css
│   │   ├── FilterBar.tsx
│   │   ├── Footer.css
│   │   ├── Footer.tsx
│   │   ├── Header.css
│   │   └── Header.tsx
│   ├── pages/
│   │   ├── Catalog.css
│   │   ├── Catalog.tsx
│   │   ├── Home.css
│   │   ├── Home.tsx
│   │   ├── NotFound.tsx
│   │   ├── SpeciesDetailPage.css
│   │   ├── SpeciesDetailPage.tsx
│   │   ├── Submit.css
│   │   └── Submit.tsx
│   ├── router/
│   │   └── index.tsx
│   ├── styles/
│   │   └── variables.css
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Contributing

We welcome contributions to the Isopod Index! Please see our [CONTRIBUTING.md](CONTRIBUTING.md) for details on how to get started. (Note: `CONTRIBUTING.md` is a placeholder and will be created later.)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details. (Note: `LICENSE` is a placeholder and will be created later.)
