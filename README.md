<a href="https://www.kassq.dev">
  <img src=".github/assets/banner.webp" alt="Windows 11 Portfolio, for the average Windows enjoyer" width="100%">
</a>

A personal portfolio that runs like a Windows 11 desktop in the browser. Live at
[kassq.dev](https://www.kassq.dev).

<table>
  <tr>
    <td width="50%"><img src=".github/assets/screenshots/desktop.webp" alt="File Explorer and Terminal open side by side on the desktop"></td>
    <td width="50%"><img src=".github/assets/screenshots/start-menu.webp" alt="Start menu with pinned and recommended apps"></td>
  </tr>
  <tr>
    <td width="50%"><img src=".github/assets/screenshots/recycle-bin.webp" alt="Recycle Bin listing desktop items that were dragged into it"></td>
    <td width="50%"><img src=".github/assets/screenshots/bluescreen.webp" alt="Blue screen shown for a 404 page"></td>
  </tr>
</table>

## Features

- Draggable, resizable windows with a working taskbar and Start menu
- File Explorer, Terminal, Notepad and Media Player
- Desktop icons you can rearrange and drop on the Recycle Bin
- Every window is a route, so any view can be linked to
- Projects, podcasts and media load live from GitHub, Spotify and Cloudinary
- A blue screen for 404s and screens narrower than 880 px

## Running locally

Requires Node 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Copy `.env.local.example` to `.env.local` for the Cloudinary and Spotify
credentials. The app runs without them, but Pictures and Videos stay empty and
podcasts show without their latest episodes.

## Stack

Next.js 16, React 19, TypeScript, Zustand, Motion and CSS Modules, deployed on
Vercel.

## License

[MIT](LICENSE)
