# assets

Drop your portrait photo here, named exactly one of:

- `portrait.png`  ← preferred
- `portrait.jpg`
- `portrait.webp`

The hero automatically rebuilds itself as a 3D particle version of the photo.

## Best result

A **cutout with a transparent background** works best — the site reads the
alpha channel and uses it to place particles only on you. Your current
`portrait.png` is exactly this, so it already works.

If the photo has a solid background, the site falls back to using the whole
frame, which is much less clean.

Brightness becomes depth, so lit areas of the face sit closer to you as the
portrait rotates. Brightness also drives the copper-to-ivory colour ramp.

## Tuning

Edit the `PORTRAIT` object near the top of `main.js` to change:

- `gamma` — lower is brighter
- `points` — particle density
- `ramp` — the colour mapping

Without a photo, the site falls back to an abstract particle figure.
