# kineticform.io — Human-Centric Biomechanics

A responsive, editorial landing page for **kineticform.io**, a conceptual biomechanical prosthetics atelier. Designed with a Swiss-industrial aesthetic—pairing warm alabaster tones, crisp hairline typography, and interactive neural telemetry—built completely with dependency-free HTML5, CSS3, and vanilla JavaScript.

🔗 **Live Demo:** https://divyakumuri.github.io/Cybrog-Themed-Landing-Page/

---

##  Key Features

- **Interactive Synaptic Waveform Canvas (`FIG 1.0`):** Real-time HTML5 `<canvas>` simulation that responds dynamically to cursor and touch input with live frequency (`Hz`) and amplitude (`mV`) telemetry readouts.
- **Editorial Architectural Layout:** Replaces conventional boxed cards with full-bleed hairline borders, asymmetric two-column sections, and high-contrast typography (`Syne`, `Plus Jakarta Sans`, and `Space Mono`).
- **Interactive Hardware Index:** Expandable accordion rows showcasing three modular augmentations (*Tactile Myo-Hand Mk.IV*, *Ocular Iris microLens*, and *Lumbar Exoskeletal Brace*) with animated performance metrics.
- **Atelier Fitting Consultation Form:** Minimalist underline-style booking form with client-side validation and instant reference dossier generation.
- **Zero-Dependency & Responsive:** Fluid mobile-first layout using CSS Grid, Flexbox, and `clamp()` typography—ready for instant GitHub Pages deployment with no build step.

---

## Tech Stack

- **HTML5:** Semantic structure and accessible ARIA attributes
- **CSS3:** Custom properties, CSS Grid, Flexbox, smooth `grid-template-rows` drawer transitions, and responsive breakpoints
- **JavaScript (ES6+):** `requestAnimationFrame` canvas rendering, `ResizeObserver`, pointer/touch event handling, and interactive DOM state

---

## Project Structure

```text
├── index.html      # Page structure, semantic sections, and consultation form
├── style.css       # Swiss-industrial design system, typography, and animations
├── javascript.js   # Interactive waveform canvas, accordion logic, and form handler
└── README.md       # Project documentation
