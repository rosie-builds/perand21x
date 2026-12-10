# PERAND21X MAN

Premium menswear storefront built from the PERAND21X MAN design (desktop + mobile).

- Next.js (App Router) with `output: 'export'` - fully static, no server needed.
- Base path `/perand21x`, served by GitHub Pages from the `docs/` folder.
- Live: https://rosie-builds.github.io/perand21x/

## What works

- Home page: hero, category tiles, best sellers, trust strip, newsletter, footer.
- Shop page with sorting, category pages (Jackets / Hoodies / Shirts / Pants).
- Product detail pages: size and quantity selection, add to cart, wishlist.
- Cart page: quantity changes, remove, delivery rule (free over 1000 EGP), demo checkout with order confirmation.
- Wishlist page: saved products, add all to cart.
- Search overlay, mobile drawer menu, mobile bottom navigation.
- Cart and wishlist persist in localStorage.
- Responsive: desktop layout matches the desktop design, mobile layout (bottom nav, 2-up grid) matches the app design.

## Run locally

    npm install
    npm run dev      # http://localhost:3000/perand21x
    npm run build    # static export into out/

Copy `out/` to `docs/` (and keep `.nojekyll`) to publish on GitHub Pages.

## Note

Checkout is a demo: no payment provider is connected, so no order is charged or fulfilled.
