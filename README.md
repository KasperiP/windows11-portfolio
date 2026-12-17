<div align="center">

<a href="https://www.kassq.dev">
  <img src=".github/assets/banner.webp" alt="Windows 11 Portfolio, for the average Windows enjoyer" width="100%">
</a>

<br>
<br>

[![Live site](https://img.shields.io/badge/live-kassq.dev-36a9e1?style=flat-square&labelColor=0d0e11)](https://www.kassq.dev)
[![Next.js](https://img.shields.io/badge/Next.js-16-36a9e1?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=0d0e11)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-36a9e1?style=flat-square&logo=react&logoColor=white&labelColor=0d0e11)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-36a9e1?style=flat-square&logo=typescript&logoColor=white&labelColor=0d0e11)](https://www.typescriptlang.org)
[![Vercel](https://img.shields.io/badge/deployed_on-Vercel-36a9e1?style=flat-square&logo=vercel&logoColor=white&labelColor=0d0e11)](https://vercel.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-36a9e1?style=flat-square&labelColor=0d0e11)](LICENSE)

**A personal portfolio that runs like a Windows 11 desktop, right in the browser.**

[**Live demo**](https://www.kassq.dev) · [Features](#features) · [Getting started](#getting-started) · [Architecture](#architecture) · [Report a bug](https://github.com/KasperiP/windows11-portfolio/issues/new?template=bug_report.md)

</div>

<br>

## Overview

Instead of a scrolling landing page, this portfolio boots into a desktop. Projects,
links, photos and podcasts live in folders you browse with File Explorer, the
"About me" page is a text file in Notepad, and windows can be dragged, resized,
minimized and stacked like on the real OS.

Every window is a real route. `/explorer/projects` opens File Explorer on the
Projects folder, `/notepad/about` opens Notepad, so any view can be linked to,
bookmarked and navigated with the browser's back and forward buttons.

## Features

| Feature            | Description                                                                                                      |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| **Window manager** | Drag, resize, maximize, minimize and focus several windows at once, with a taskbar that tracks what is open.     |
| **File Explorer**  | Windows 11 layout with tab bar, address bar, command bar, sidebar navigation and a details view.                 |
| **Recycle Bin**    | Drag desktop icons onto the bin, then restore them or empty it. Rearranged icons stay put while the tab is open. |
| **Terminal**       | A Git Bash style shell with `help`, `ls`, `echo`, `whoami` and `clear`.                                          |
| **Notepad**        | The "About me" page, with a menu bar and status bar like the real app.                                           |
| **Media Player**   | Opens photos and videos from the Pictures and Videos folders.                                                    |
| **Live content**   | Projects come from the GitHub API, podcasts from Spotify, and media from Cloudinary, all revalidated with ISR.   |
| **Blue screen**    | Unknown routes and screens under 880&nbsp;px get a faithful BSOD instead of a broken layout.                     |

## Screenshots

<table>
  <tr>
    <td width="50%"><img src=".github/assets/screenshots/desktop.webp" alt="File Explorer and Terminal open side by side on the desktop"></td>
    <td width="50%"><img src=".github/assets/screenshots/start-menu.webp" alt="Start menu with pinned and recommended apps"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Multitasking</b>: File Explorer and Terminal</sub></td>
    <td align="center"><sub><b>Start menu</b></sub></td>
  </tr>
  <tr>
    <td width="50%"><img src=".github/assets/screenshots/recycle-bin.webp" alt="Recycle Bin listing desktop items that were dragged into it"></td>
    <td width="50%"><img src=".github/assets/screenshots/bluescreen.webp" alt="Blue screen shown for a 404 page"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Recycle Bin</b>: drag and drop from the desktop</sub></td>
    <td align="center"><sub><b>404</b>: the blue screen of death</sub></td>
  </tr>
</table>

## Tech stack

| Area      | Tools                                                                                                                                                     |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, parallel routes, Turbopack), [React 19](https://react.dev)                                                  |
| Language  | [TypeScript](https://www.typescriptlang.org)                                                                                                              |
| State     | [Zustand](https://zustand.docs.pmnd.rs), with `persist` for the desktop session                                                                           |
| Windowing | [`react-rnd`](https://github.com/bokuweb/react-rnd) for drag and resize, [`react-selecto`](https://github.com/daybrush/selecto) for rubber-band selection |
| Animation | [Motion](https://motion.dev)                                                                                                                              |
| Styling   | CSS Modules                                                                                                                                               |
| Data      | GitHub REST API, Spotify Web API, Cloudinary Admin API                                                                                                    |
| Tooling   | ESLint, Stylelint, Prettier, pnpm                                                                                                                         |
| Hosting   | [Vercel](https://vercel.com)                                                                                                                              |

## Getting started

### Prerequisites

- **Node.js 24** (pinned in [`.nvmrc`](.nvmrc), so `nvm use` picks it up)
- **pnpm 10** (enable it with `corepack enable`)

### Install and run

```bash
git clone https://github.com/KasperiP/windows11-portfolio.git
cd windows11-portfolio
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Environment variables

Copy the example file and fill in the values you have:

```bash
cp .env.local.example .env.local
```

| Variable                       | Used by                                    | Required |
| ------------------------------ | ------------------------------------------ | :------: |
| `CLOUDINARY_CLOUD_NAME`        | Pictures and Videos folders                |    No    |
| `CLOUDINARY_API_KEY`           | Pictures and Videos folders                |    No    |
| `CLOUDINARY_API_SECRET`        | Pictures and Videos folders                |    No    |
| `SPOTIFY_CLIENT_ID`            | Podcasts folder (client-credentials grant) |    No    |
| `SPOTIFY_CLIENT_SECRET`        | Podcasts folder (client-credentials grant) |    No    |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS` | Google Analytics measurement ID            |    No    |

> [!TIP]
> Every variable is optional. Without credentials, the folders that need them
> render empty instead of failing the build, so the rest of the desktop works
> out of the box.

## Scripts

| Command                               | Description                           |
| ------------------------------------- | ------------------------------------- |
| `pnpm dev`                            | Start the development server          |
| `pnpm build`                          | Create a production build             |
| `pnpm start`                          | Serve the production build            |
| `pnpm typecheck`                      | Type-check with `tsc --noEmit`        |
| `pnpm lint` / `pnpm lint:fix`         | Lint TypeScript and React with ESLint |
| `pnpm lint:css` / `pnpm lint:css:fix` | Lint CSS with Stylelint               |
| `pnpm format` / `pnpm format:check`   | Format with Prettier                  |

## Architecture

```text
app/
├── @explorer/explorer/…   # File Explorer routes, one per folder
├── @notepad/notepad/…     # Notepad routes
├── @terminal/terminal/    # Terminal route
├── layout.tsx             # Mounts the desktop and the three window slots
└── not-found.tsx          # Blue screen for unknown routes
components/
├── layouts/Layout/        # The desktop shell
├── modules/               # Taskbar, Start menu, desktop icons, blue screen
├── utils/DraggableWindow/ # Shared window chrome: drag, resize, maximize
└── windows/               # File Explorer, Notepad, Terminal, Media Player, dialogs
hooks/                     # Route-to-window sync, viewport size
lib/                       # Desktop items, window registry, metadata helpers
store/                     # Zustand stores for windows and desktop layout
```

**Windows are parallel routes.** Each app renders into its own
[parallel-route slot](https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes)
(`@explorer`, `@notepad`, `@terminal`). Next.js keeps a slot's last page mounted
during client navigation, so every opened window stays alive while the URL follows
the focused one.

**The URL drives the window manager.** `useRouteSync` maps the current path to a
window and opens or focuses it, so links, back and forward, and full page loads
all go through one code path. Which windows are visible, minimized or maximized
lives in a Zustand store, independent of the active route.

**The desktop lasts for the session.** Icon positions and Recycle Bin contents are
kept in `sessionStorage` through Zustand's `persist` middleware, so every new visit
starts with a fresh desktop.

## Contributing

Bug reports are welcome. Please use the
[bug report template](https://github.com/KasperiP/windows11-portfolio/issues/new?template=bug_report.md).
This is a personal portfolio, so feature requests may not be taken on, but feel
free to fork it and make it your own.

## License

Released under the [MIT License](LICENSE).

<div align="center">
<br>
<sub>Built by <a href="https://github.com/KasperiP">Kasperi Pohtinen</a> · <a href="https://www.kassq.dev">kassq.dev</a></sub>
<br>
<sub>Not affiliated with or endorsed by Microsoft. Windows is a trademark of Microsoft Corporation.</sub>
</div>
