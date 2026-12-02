<p align="center"><img src="https://images.unsplash.com/photo-1533167649158-6d508895b680?ixlib=rb-1.2.1&auto=format&fit=crop&w=1189&q=80" alt="Project Logo"></p>

This project was bootstrapped with [Create Hydro App](https://github.com/Krutsch/create-hydro-app).

# hydro-starter ⚡️

A simple set-up.<br>
➡ This contains:

- hydro-js
- Comlink
- PWA
- Image optimization
- TailwindCSS with PostCSS
- JSX & TypeScript
- Bundler with Hot Module Replacement
- Prettier & ESLint
- Playwright with Accessibility Tests

## Build security

`npm run build` computes CSP SHA-256 hashes from every final HTML document,
including the dynamic `build/app/index.html` fragment, and writes them to
`build/_headers`. Deploy the generated HTML and headers from the same build.

Serve the application over HTTPS and configure the hosting platform to apply
`build/_headers`. HSTS starts at five minutes; increase its lifetime only after
verifying HTTPS for the intended host. Add `includeSubDomains` only after
verifying every subdomain.

Trusted Types is report-only because Hydro parses HTML strings with protected
DOM APIs. Before enforcing it, migrate those sinks to a framework-compatible,
restricted policy and test the app and worker in all supported browsers. To
collect reports, configure a real reporting endpoint on the host and add its
`Reporting-Endpoints` entry and `report-to` directive to the report-only
policy. Do not use a pass-through default policy.

The service worker uses bounded network-first caches for pages, scripts, styles,
workers, and images. Previously visited resources can be used offline; a first
visit still needs a network connection.
