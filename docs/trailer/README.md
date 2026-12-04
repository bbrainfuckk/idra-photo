# Idra Photo: Keep the look

[![Watch the trailer](poster.jpg)](idra-photo-trailer.mp4)

[Watch/download MP4](https://github.com/bbrainfuckk/idra-photo/raw/refs/heads/main/docs/trailer/idra-photo-trailer.mp4)

[Download the 60 fps master](https://github.com/bbrainfuckk/idra-photo/raw/refs/heads/main/docs/trailer/idra-photo-master.mp4)

A 21-second, 1920 × 1080 trailer made with [idra-motion](https://github.com/bbrainfuckk/idra-motion). Every image in it is a real result from [docs/results](../results/README.md). Caption-led, with synthesized music and sound effects.

What it shows, in order:

1. A one-line request and the brief kept for every image (palette, light, finish, what may change).
2. The two accepted skincare photos: same look, new angle.
3. The dashboard test: the first attempt rejected for extra green under the one-blue-accent rule, then the accepted retry. A loupe shows the same spot in both.
4. The [crown kingdom](../results/crown-kingdom/README.md) edit: the first upload wipes to the approved image, then the camera tours its details (bridge citizens, the open belfry, the observatory island, the cistern terraces, the gabled archive, the orchard bastion, the beacon tower) with the upload inset for comparison.
5. Covers and posters from [docs/results/claude-gallery](../results/claude-gallery), drawn in code with idra-taste.

The request, brief and review graphics illustrate the workflow; they are not a recording of a separate Idra application.

## Files

- `idra-photo-trailer.mp4`: 30 fps web cut, under 10 MB, with audio.
- `idra-photo-master.mp4`: 60 fps master with two temporal samples for motion blur, with audio.
- `poster.jpg`: full-size poster from 10.4 seconds (the approved kingdom).
- `scene.html`: original scene and beat sheet; images reuse `../results/`.
- [CREDITS.md](CREDITS.md): image provenance, music/SFX, font licenses, and renderer credits.
- [verification.json](verification.json): dimensions, duration, codecs, hashes, loudness, and review record for both video versions.

## Re-render

Connect idra-motion, then call its `stills` or `render` tool with this `scene.html` as `scene` and the absolute Idra Photo checkout directory as `root`, so `../results/...` paths resolve. The installed idra-motion server supplies `/engine`, `/fonts`, and `/sfx`; its implementation and binaries are not included here. Hanken Grotesk and Google Sans Code load from Google Fonts, so the render needs network access. The scene's `draw(t)` and sound cues read the same beat times.

For the web cut use `quality: "web"`, `fps: 30`, `crf: 25`. For the master use `quality: "master"`, `fps: 60`, `subframes: 2`. Start with one or two capture workers on a machine with limited free memory.
