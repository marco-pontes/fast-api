# Vivid Pixel Monorepo

This monorepo hosts four related packages under the @vivid-front scope. Together, they provide a modular toolkit for creating and consuming simple fake APIs during development.

Packages
- @vivid-front/commons: Shared utilities for config loading and common types used by the other packages.
- @vivid-front/bundler: Helpers to inject HTTP client endpoint configuration at build time via bundlers (Vite/Webpack).
- @vivid-front/http: Minimal HTTP server utilities used by the fake API runtime.
- @vivid-front/fake-api: The main developer tool and CLI to spin up a fake API from a file/folder structure.

Getting started
- Install: Use your favorite package manager in each package or via your app.
- Node version: Requires Node >= 22.18.0 for all packages.

Repository
- Package directories are under packages/<name>.
- Each package contains its own README with installation and usage details specific to that package.

License
MIT