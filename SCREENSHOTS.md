# Adding screenshots & achievement images

Images live in `public/` and are referenced by their web path (Vite serves
`public/` at the site root, so `public/screenshots/foo/01.png` → `/screenshots/foo/01.png`).

Until you add images, every card shows a "no image yet" placeholder — the site
works fine with zero images.

## Project screenshots

Folders (one per project):

```
public/screenshots/coop-tracker/
public/screenshots/bindery/
public/screenshots/travel-planner/
public/screenshots/truflo/
```

To add screenshots to a project:

1. Drop image files (`.png`/`.jpg`) into that project's folder, e.g.
   `public/screenshots/truflo/01.png`, `02.png`, …
2. Open `src/data/projects.ts` and list the paths in that project's `images`
   array, in the order you want them shown:

   ```ts
   {
     name: 'TruFlo',
     // …
     images: [
       '/screenshots/truflo/01.png',
       '/screenshots/truflo/02.png',
     ],
   }
   ```

The carousel auto-plays (4s), and you can click the `‹ ›` arrows, use the ← / →
keys while it's focused, or click the dots. One image = no controls, just the image.

## Achievement images

Folder: `public/achievements/kinetic-vision/`

1. Drop images into the folder.
2. Open `src/data/achievements.ts` and list them in that achievement's `images`
   array:

   ```ts
   images: [
     '/achievements/kinetic-vision/01.png',
     '/achievements/kinetic-vision/02.png',
   ],
   ```

New achievement? Add an object to the `achievements` array with a new `slug`,
and create `public/achievements/<slug>/`.
