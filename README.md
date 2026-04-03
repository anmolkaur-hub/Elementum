<!-- Assignment -->

A pixel-faithful conversion of the Elementum Figma design into a responsive React application.

## Tech Stack
- React 18 + Vite
- Plain CSS (CSS variables, BEM naming)
- Fonts: DM Serif Display + DM Sans (Google Fonts)

## Features
- ✅ All Figma sections implemented: Navbar, Hero, About, Services, Testimonials, Newsletter, Footer
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Hover interactions on nav links, avatars, service rows, footer links
- ✅ Subtle animations: fade-in-up on hero, floating blobs, avatar scale-on-hover
- ✅ Testimonial carousel with dot navigation
- ✅ Email subscription form with success state
- ✅ Docker setup for one-command deployment

## Run with Docker

```bash
git clone <https://github.com/anmolkaur-hub/Elementum.git>
cd elementum
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000)

## Run locally (dev)

```bash
npm install
npm run dev
```

## Project Structure

```
src/
  components/
    Navbar.jsx / Navbar.css
    Hero.jsx / Hero.css
    About.jsx / About.css
    Services.jsx / Services.css
    Testimonials.jsx / Testimonials.css
    Newsletter.jsx / Newsletter.css
  index.css        ← global tokens & resets
  App.jsx
  main.jsx
```
