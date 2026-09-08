# ANIMATED WAEN REBUILD — SOURCE-TO-NEW-SITE PLAN

## Opening
- Animated WAEN mark/logo reveal
- Choice: Enter / Enter with Sound
- Audio starts only after user interaction
- Cinematic student/campus sequence
- Strong WAEN statement with motion typography

## Homepage
1. Hero / sound entry
2. What WAEN is
3. Animated global-network proof
4. Curriculum journey: K-2 -> K-10 -> WACE / WAM
5. SCSA relationship / support story
6. Four services
7. Future study/global opportunity
8. Leadership
9. Testimonials only if verified
10. EOI / consultation
11. Contact/footer

## Motion stack recommendation
- GSAP + ScrollTrigger for choreographed scroll motion
- Lenis-style smooth scrolling
- Framer Motion for UI transitions
- Optional Three.js/WebGL for one hero or curriculum scene only
- Animated route/path through K-2/K-10/WACE/WAM
- Magnetic buttons on desktop
- Image parallax and reveal masks
- Page-transition overlay using WAEN geometry
- prefers-reduced-motion support
- mobile fallback with lighter motion

## Music
- Use an original or properly licensed instrumental
- Persistent mute/play control
- Remember user's audio preference during session
- Never force autoplay with sound
- Compress audio and lazy-load it

## CMS / migration
Every new page should have structured fields:
- title
- intro
- section blocks
- images
- CTA
- SEO title/description
- canonical old URL
- redirect target
- status: approved / rewrite / verify / retire

## Before switching domain
- export existing WordPress database
- export wp-content/uploads
- save wp-content/themes and plugins if needed
- capture forms and submission routing
- create old-URL redirect map
- test forms
- test mobile
- verify analytics / Search Console / sitemap
