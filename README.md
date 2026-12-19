# UDBW — Universal DB Workbench

UDBW is a cross-platform desktop workbench (Electron + React) for MySQL, PostgreSQL, Supabase, MongoDB and Firebase Firestore.

**Website and documentation: https://udbworkbench.web.app/**

| | |
| --- | --- |
| [Download](https://udbworkbench.web.app/download/) | Windows, macOS and Linux installers |
| [Get started](https://udbworkbench.web.app/getting-started/) | First connection and first query |
| [Connections](https://udbworkbench.web.app/connections/) | Setup for each database and SSH tunnels |
| [Features](https://udbworkbench.web.app/features/) | Browsing, querying, command syntax, export |
| [Security](https://udbworkbench.web.app/security/) | How secrets and connections are protected |
| [Development](https://udbworkbench.web.app/development/) | Build from source, tests, CI/CD, releases, roadmap |

## Quick start

```bash
yarn install
yarn start      # builds the UI, then opens the app
yarn dev        # Vite dev server with hot reload
```

Requires Node.js 20 or newer and [Yarn 1](https://classic.yarnpkg.com/).

## Code signing policy

Installers are currently unsigned. See the [code signing policy](https://udbworkbench.web.app/code-signing/) for the current status and team roles.

## Privacy policy

This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it. See the full [privacy policy](https://udbworkbench.web.app/privacy/).

## Contributing

Releases are versioned from Conventional Commit messages (`feat:`, `fix:`, `feat!:`, ...). The [website](https://udbworkbench.web.app/) is kept in a separate repository: to correct or suggest something in the documentation, open an issue here.

## License

Released under the [MIT License](LICENSE).
