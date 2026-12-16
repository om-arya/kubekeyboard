# kubekeyboard
100% locally-hosted, open-source musical keyboard, played from a PC keyboard ⌨️🎹✨

## Features
1. Keyboard-playable keyboard with 20+ instruments to choose from (acoustic, synths, leads, bass)
2. Customizable keyboard appearance such as piano, organ, xylophone, golden piano, etc.
3. Record keyboard tracks with visuals (rectangles for notes) and download your tracks / share with friends
4. Metronome to stay on beat with adjustable tempo
5. Key-forcing (disable off-key key keys) to stay on key
6. Adjustable volume and reverb
7. Practice with preloaded pieces like Mozart and Beethoven, with scores for how well you play them
8. Stacking / vocal stacking / beat layering

## Tech Stack
1. **Kubernetes** for the multi-container setup
2. **Docker** for packaging the app components into images
3. **Go** for the backend engine (API, audio upload/streaming)
4. **NGINX** for audio delivery and byte-range caching
5. **MinIO** for S3-compatible raw audio storage
6. **PostgreSQL** for storing your user preferences, track metadata, and sharing links
7. **Redis** for caching active settings and pre-loaded piece metadata
8. **Next.js (React)** for the UI and instrument sound bundling/decoding
9. **Tailwind CSS** for component-based styling

## Start-up guide
1. `kind create cluster --name my-kubekeyboard --config kind-config.yaml`
