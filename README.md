# Nikhil Sonwane — Developer Portfolio

An interactive React portfolio built with Vite, using the supplied artwork for the hero, showreel, featured projects, about section, and contact footer, with matching icons for the skill cards. The content highlights Nikhil’s development, technology, and creative interests.

## Run locally in VS Code

1. Open this repository folder in VS Code.
2. Open the integrated terminal.
3. Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Included

- Responsive hero with portrait, an enlarged speech bubble, scroll-snap role carousel, showreel action, and project navigation.
- Four featured project cards with a project gallery and detail dialogs.
- Six skill cards for Java, Python, C, C++, Photoshop, and Premiere Pro, with matching icons and detail dialogs.
- About and contact sections with the supplied biography, portrait, email, phone, and LinkedIn links.
- Mobile navigation, scroll-linked reveals, CSS scroll-timeline effects, and reduced-motion support.
- A small pointer ring on devices with a fine pointer; it is hidden on touch devices.

## Artwork

The referenced artwork is stored in `public/animator/`. The mascot uses a transparent background for footer integration. The showreel preview retains its baked-in play artwork, with an HTML play control aligned over it for interaction. Skill icons are from Devicon; its MIT license notice is included beside the assets.

## Deploying manually

If importing the repository into Vercel, use:

- Framework: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
