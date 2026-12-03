# Popsic Video Asset

Drop your scroll-scrubbed rotation video here as:

- `public/popsic-rotation.mp4` OR
- `public/videos/popsic-rotation.mp4`

The `#hero-product-stage` container automatically detects the video, loads its duration, and scrubs `currentTime` smoothly via Framer Motion `useScroll` + `useTransform` on scroll. Until the video is added, the styled 3D-reactive lime-green (`#d8f781`) Popsic can fallback renders automatically.
