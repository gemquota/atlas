# Atlas

**Status: placeholder — not a functional application.**

The repository description states the intended direction: a vibe-coded
utility for managing locations and navigation in a game world. That is an
intention, not a verified feature list.

## What is actually in this repository

- `index.html` — redirects to `./docs/`.
- `docs/index.html` — placeholder page stating that the Space source
  export is pending.
- `docs/.nojekyll` — GitHub Pages marker.
- `tests/placeholder.test.mjs` — checks that the placeholder stays honest
  (redirect target, placeholder wording, viewport metadata).

There is no application source, map, location database, navigation engine,
persistence, API, or build step in this repository. Nothing here should be
described, deployed, or reviewed as a working Atlas product.

## Source-recovery gate (milestone M0)

Before any application development:

1. Locate the original Atlas Space source/export and confirm it is really
   Atlas (provenance, entry point, dependencies, assets).
2. Export that source into this repository with minimal structural change.
3. Replace the placeholder in `docs/index.html` with the real entry point.
4. Only then define the coordinate/world model and location/navigation
   behaviour from the recovered source — do not invent them here.
5. Add behaviour tests and verify at 390px and on the moto g57.

If the original source cannot be recovered, stop and report that blocker.
Do not silently substitute a newly invented application and call it Atlas.

## Local check

```sh
node --test tests/placeholder.test.mjs
```

This verifies placeholder honesty only. It does not verify any Atlas
functionality, because none exists in this repository yet.
