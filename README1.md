<<<<<<< HEAD
# template_1
=======
# Michael Smith — Portfolio (Tailwind + GSAP + hls.js)

Overview
- Premium dark-mode portfolio landing page built with HTML, Tailwind CDN, vanilla JS, GSAP, ScrollTrigger, hls.js and Lenis.

Files
- `index.html` — main page
- `style.css` — custom variables, keyframes, UI utilities
- `main.js` — interactions: loader, HLS handling, GSAP animations, ScrollTrigger, Lenis

Run locally
1. Serve the folder with a local HTTP server (required for HLS/video to work reliably):

```bash
cd "c:\Users\Kartik\Learning material"
python -m http.server 8000
# or: npx serve .
```

2. Open http://localhost:8000 in your browser.

Notes
- HLS streams require a server context (not file://). If the provided Mux HLS is blocked, replace with another HLS or MP4 URL.
- Tailwind is included via CDN for convenience; for production consider building a tailored CSS bundle.
- Assets are loaded from Unsplash for placeholders; replace with your own optimized images.

Next steps (I can do):
- Tweak responsive typography and spacing
- Add accessibility attributes and keyboard nav
- Optimize and inline critical CSS for performance
>>>>>>> 43ae75a (Initial commit)
