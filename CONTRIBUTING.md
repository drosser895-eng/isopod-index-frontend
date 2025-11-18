# Contributing to Isopod Index Frontend

We welcome contributions to the Isopod Index project! By contributing, you help us build a better resource for the isopod community. Please take a moment to review this document to understand our contribution guidelines.

## How to Contribute

### 1. Fork the Repository

First, fork the `isopod-index-frontend` repository to your GitHub account.

### 2. Clone Your Fork

Clone your forked repository to your local machine:

```bash
git clone https://github.com/YOUR_USERNAME/isopod-index-frontend.git
cd isopod-index-frontend
```

### 3. Create a New Branch

Create a new branch for your feature or bug fix. Use a descriptive name for your branch (e.g., `feature/add-dark-mode`, `bugfix/fix-catalog-filter`).

```bash
git checkout -b feature/your-feature-name
```

### 4. Set Up Your Development Environment

Ensure you have Node.js and npm installed. Then, install the project dependencies:

```bash
npm install
```

### 5. Make Your Changes

*   **Code Style:** Adhere to the existing code style. We use ESLint for linting.
*   **TypeScript:** All new code should be written in TypeScript.
*   **Components:** When creating new UI components, ensure they are reusable, accessible, and responsive.
*   **Testing:** Write unit tests for new components and features. Ensure existing tests pass.
*   **Documentation:** Update relevant documentation (e.g., `README.md`, `src/components/common/README.md`) for any new features or changes.

### 6. Test Your Changes

Before submitting a pull request, ensure your changes work as expected and all tests pass:

```bash
npm run test # (Once testing is fully set up by Terminal 3)
npm run lint
npm run build
```

### 7. Commit Your Changes

Commit your changes with a clear and concise commit message. Follow conventional commits if possible (e.g., `feat: add new feature`, `fix: resolve bug`).

```bash
git commit -m "feat: Add a new amazing feature"
```

### 8. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 9. Create a Pull Request

Go to your forked repository on GitHub and open a new pull request to the `main` branch of the original `isopod-index-frontend` repository. Provide a clear description of your changes.

## Code of Conduct

Please note that this project is released with a [Contributor Code of Conduct](CODE_OF_CONDUCT.md). By participating in this project, you agree to abide by its terms. (Note: `CODE_OF_CONDUCT.md` is a placeholder and will be created later.)

## Reporting Bugs

If you find a bug, please open an issue on GitHub with a clear description, steps to reproduce, and expected behavior.

## Feature Requests

For new feature ideas, please open an issue on GitHub to discuss it first.

Thank you for contributing!
