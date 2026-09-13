# KopiKhe Website

Landing page modern untuk perusahaan kopi Indonesia — **KopiKhe**.

## Tech Stack

| Teknologi | Versi/Detail |
|-----------|--------------|
| HTML5 | Semantic markup, ES Module scripts |
| CSS3 | Custom Properties, Grid, Flexbox, Animations, Glassmorphism |
| JavaScript | ES6+ (Modules, localStorage, IntersectionObserver) |
| Font | Google Fonts — Poppins (300, 400, 500, 600, 700) |
| Icons | Inline SVG (no Font Awesome) |
| Images | Unsplash + iStock hotlinking |
| Hosting | Static file (Laragon/XAMPP/local) |

**Tanpa framework** — pure vanilla HTML/CSS/JS.

## Fitur

- **Full-Screen Hero** — Immersive parallax + animated gradient blobs
- **Brand Story** — Parallax section dengan quote
- **Testimoni** — Glass cards dengan IntersectionObserver scroll reveal
- **Keunggulan** — Horizontal scroll cards
- **About** — Hero parallax + Timeline journey + Visi Misi + Commitment
- **Produk Katalog** — 12 jenis kopi, search, filter by category
- **Keranjang Belanja** — Sidebar cart, localStorage persistence
- **Checkout via WhatsApp** — Redirect ke wa.me dengan format pesan
- **Contact Form** — Sanitized input, WhatsApp redirect
- **Responsive** — Mobile-first, optimized untuk all screen sizes
- **Dark Theme** — Full immersive dark (`#2f2d2c`) dengan glass effects
- **Smooth Animations** — CSS transitions + JS scroll reveals
- **Security** — `.gitignore`, `rel="noopener noreferrer"`, CSP headers, form sanitization

## Halaman

| Halaman | File | Deskripsi |
|---------|------|-----------|
| Home | `index.html` | Hero, Brand Story, Testimoni, Keunggulan |
| About | `about.html` | Hero, Story, Visi Misi, Timeline, Commitment |
| Product | `product.html` | Katalog + Search + Filter + Cart Sidebar |
| Contact | `contact.html` | Form + Info Cards (WA, IG, Email, Alamat) |

## Struktur Project

```
KopiKhe-Website/
├── index.html
├── about.html
├── product.html
├── contact.html
├── .gitignore
├── README.md
├── _headers                  # Deployment security headers
├── css/
│   ├── variables.css         # CSS custom properties (colors, spacing, etc.)
│   ├── base.css              # Reset, typography, utilities, buttons
│   ├── components.css        # Navbar, Footer, Toast, Cards, Back-to-top
│   └── pages/
│       ├── home.css          # Hero, Story, Testimoni, Keunggulan
│       ├── about.css         # Hero, Story, Visi Misi, Timeline, Commitment
│       ├── product.css       # Product grid, Cart sidebar
│       └── contact.css       # Contact form, Info cards
├── js/
│   ├── app.js                # Shared init (navbar, hamburger, toast, badge)
│   ├── cart.js               # Cart module (localStorage CRUD, WhatsApp)
│   └── pages/
│       ├── home.js           # Parallax, scroll reveal, IntersectionObserver
│       ├── product.js        # Product rendering, search, filter, cart UI
│       └── contact.js        # Form handler, sanitization, WhatsApp redirect
```

## Design System

| Token | Value | Kegunaan |
|-------|-------|----------|
| Primary | `#c67c4e` | Warna utama (buttons, accents) |
| Primary Light | `#e8956a` | Hover states, highlights |
| Primary Dark | `#a5623e` | Active states |
| Dark | `#2f2d2c` | Background utama |
| Cream | `#fff0e6` | Alternatif light bg |
| Star | `#f5a623` | Rating bintang |
| Danger | `#e74c3c` | Hapus, error |
| Font | Poppins | Semua teks |
| Radius | 8/16/24/30px | Card, button, input |
| Transition | 0.3s ease | Semua animasi |

## Security

| Measure | Detail |
|---------|--------|
| `.gitignore` | Sembunyikan file sensitif dari repo |
| `rel="noopener noreferrer"` | Semua external links terproteksi dari tabnabbing |
| `_headers` | CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy |
| Form sanitization | Input di-escape sebelum dikirim ke WhatsApp |
| HTTPS | Semua external resources pakai HTTPS |
| Meta tags | Robots, theme-color, Open Graph untuk SEO + social sharing |

## Cara Menjalankan

1. Clone repo: `git clone https://github.com/username/KopiKhe-Website.git`
2. Buka dengan Local Development Server (Laragon/XAMPP)
3. Akses `http://localhost/KopiKhe-Website/`
4. Atau buka `index.html` langsung di browser

## Author

KopiKhe — 2025
