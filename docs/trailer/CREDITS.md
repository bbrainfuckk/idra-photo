# Idra Photo: Keep the look

Created 2026-10-16 for [Idra Photo](https://github.com/bbrainfuckk/idra-photo); remade 2026-12-04.

21.3 seconds, 1920 × 1080, 16:9. Caption-led, with instrumental music and sound effects; no spoken narration or voice provider was used.

## Picture and content

Original scene design, typography, timing, and workflow illustrations authored for this trailer. Every image is taken unchanged from `docs/results`, where its prompt, hash, and review evidence remain:

- `product/1.png`, `product/2.png`: the accepted skincare pair.
- `ui/rejected-1.png`, `ui/1.png`: the rejected dashboard (extra green) and the accepted retry.
- `crown-kingdom/first-upload.jpg`, `crown-kingdom/final.png`: the uploaded scene and the approved edit. The detail captions follow that case's README.
- `claude-gallery/biyahe.jpg`, `low-tide-radio.jpg`, `compline.png`, `night-market.jpg`: covers and posters drawn in code with idra-taste, not generated images.

No new images or third-party stock footage were added. The short request and brief shown are illustrative; exact generation prompts remain in the results manifests. Visual review judgments come from the host; the trailer does not claim guaranteed pixel-perfect output or a completed autonomous Claude generation test. Claude requires a connected image-generation tool.

## Sound

Instrumental music is synthesized by the scene with idra-motion's sound API. The click, tick, pop, whoosh, and impact effects use the bundled idra-motion sound kit, identified by that project as public domain / CC0. No commercial song, recorded performer, or cloned voice is used.

The MP4 soundtrack is mixed to a target of -16 LUFS by the idra-motion renderer. Technical measurements are recorded separately in `verification.json`.

## Fonts

Hanken Grotesk (copyright The Hanken Grotesk Project Authors) and Google Sans Code (copyright Google LLC), both under the [SIL Open Font License 1.1](https://openfontlicense.org), loaded from Google Fonts at render time. Font binaries are not redistributed with the trailer.

## Rendering and source

Rendered with [idra-motion](https://github.com/bbrainfuckk/idra-motion), headless Chromium, and FFmpeg. idra-motion is source available under its own license; its engine, sound files, and executables are not redistributed here. The custom scene imports its installed engine API. The resulting videos and original scene are for the Idra Photo project.

Deliverables: a 60 fps master with motion blur, a 30 fps web cut, and a poster. The repository includes both video versions, the poster, and the original scene.
