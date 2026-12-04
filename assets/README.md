# assets

Hero portrait sources, tried in this order:

- `portrait-full.jpg` — full head-and-shoulders photo (current)
- `portrait.png` — transparent cut-out (fallback)
- `portrait.jpg`
- `portrait.webp`

The hero automatically rebuilds itself as a 3D particle version of the photo.

## How the mask works

- If the image has a real alpha channel, the site uses it to place particles
  only on the subject (the old `portrait.png` cut-out works this way).
- If the image is a normal photo on a **black studio background**, the site
  flood-fills the dark backdrop from the top and side edges, keeping interior
  dark detail such as hair and the shirt. A black backdrop is therefore ideal.
- A busy or light background will not key out cleanly.

Brightness becomes depth, so lit areas of the face sit closer to you as the
portrait rotates. Brightness also drives the silver-to-ivory colour ramp.

## Tuning

Particle density, scale, lift and the eye-gaze boxes live in `loadPortrait()`
inside `main.js`.

Without a photo, the site falls back to an abstract particle figure.
