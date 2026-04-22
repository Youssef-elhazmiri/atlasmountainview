🏗️ Prompt: Mersi Architecture Website Replica

Build a luxury architecture interior design studio website inspired by Mersi Architecture (mersi-architecture.com). The site should feel like a high-end Parisian interior design portfolio — quiet luxury, editorial, refined minimalism.


🎨 Design Direction

Aesthetic: Quiet luxury — cream/off-white backgrounds, dark charcoal text, editorial spacing
Fonts: A serif display font (like Playfair Display or DM Serif Display) for headings, and a light sans-serif (Cormorant Garamond or Jost) for body
Color palette: #F5F0E8 (warm cream), #1a1a1a (near-black), #9a8c7e (warm taupe accent)
Cursor: Custom minimal cursor dot


📐 Layout & Structure
Navigation (fixed top)

Left: Studio logo MERSI in small elegant caps
Right: nav links — projets · agence · process · shop · contact · instagram
On mobile: hamburger → fullscreen overlay menu with large serif links

Hero Section

Full-viewport height
Large italic serif headline split into two lines:
"Quiet luxury interiors" / "shaped by true stories"
Slow fade-in on load
A large background logo/watermark (faint cream-on-cream) centered

Project Grid (main section)

Masonry or 2-column asymmetric grid of project cards
Each card: full-bleed image + on-hover reveal of project name, location, type, year
Hover: smooth overlay fade with project metadata
Images use object-fit: cover, tall portrait ratio

Footer

Minimal: news · Mentions légales left, Website by FLOT NOIR right
Thin top border


✨ Animations & Transitions

Page load: Staggered fade-up for nav and hero text (CSS animation-delay)
Image hover: Overlay slides up from bottom with transform: translateY + opacity transition (300ms ease)
Nav links: Underline slides in from left on hover
Mobile menu: Full-screen overlay with clip-path or opacity + translateY transition
Scroll: Images subtly scale up (transform: scale(1.03)) on scroll entry using IntersectionObserver


🗂️ Project Cards Data (sample)
TitleLocationTypeYearNayaLevalloisRésidentiel2025Maurice CafeParis 8Hospitality2025BerriParis 8Résidentiel2025CookParis 17Hospitality2025SégurParis 7Résidentiel2025TonnenamiParis 6Résidentiel2024
Use placeholder images from https://picsum.photos/seed/[name]/600/800 for architecture interiors.

💻 Technical Stack

Pure HTML + CSS + Vanilla JS (single file)
No frameworks needed
Use IntersectionObserver for scroll animations
CSS custom properties for all colors/fonts
Fully responsive (mobile-first)