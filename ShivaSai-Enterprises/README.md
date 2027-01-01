# Shiva Sai Enterprises — Website Redesign (Version 4)

Apple-inspired, responsive industrial website for **Shiva Sai Enterprises (Innovative Packaging Unit)** featuring an interactive Three.js 3D product showcase, manufacturing gallery, material area calculator, quotation shopping cart, and WhatsApp enquiry integration.

## Project Structure

```text
ShivaSai-Enterprises/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── 3d-products.js
│   ├── calculator.js
│   └── shopping-cart.js
└── assets/
    └── images/
        ├── production-line-machine.jpg
        ├── foil-processing-machine.jpg
        ├── seal-release-liner.jpg
        ├── plain-round-seal.jpg
        ├── purewrap-foil-pack.jpg
        ├── material-roll-machine.jpg
        ├── printed-round-seal.jpg
        └── seal-cutting-machine.jpg
```

## Important: Adding Your 8 Original Business Photographs

No placeholder stock photos are bundled in this package so that only authentic Shiva Sai Enterprises photographs are displayed. Before deploying, copy your 8 original photographs into `assets/images/` using these exact filenames:

1. `production-line-machine.jpg`
2. `foil-processing-machine.jpg`
3. `seal-release-liner.jpg`
4. `plain-round-seal.jpg`
5. `purewrap-foil-pack.jpg`
6. `material-roll-machine.jpg`
7. `printed-round-seal.jpg`
8. `seal-cutting-machine.jpg`

## Key Features

- **Dark Charcoal & Metallic Silver Aesthetic**: Frosted-glass navigation, smooth scroll transitions, and responsive desktop/mobile layouts.
- **Interactive 3D Showcase (`js/3d-products.js`)**: Real-time Three.js hero animation and interactive 3D product viewer for Aluminium Foils, Printed Seals, Plain Seals, and Inner Chocolate Wraps.
- **Focused Product Catalog**: Strictly covers Aluminium Foils (including PureWrap 72-metre pack), Printed Seals, Plain Seals (including release liner), and Inner Chocolate Wraps — all labeled `Price: Quotation Required`.
- **Material Area Calculator (`js/calculator.js`)**: Computes approximate material area using `Area (m²) = (Width × Length × Quantity) ÷ 10,000`, with a dimensional-estimate disclaimer and direct WhatsApp sharing.
- **Quotation Shopping Cart (`js/shopping-cart.js`)**: Persistent `localStorage` cart with add/remove, quantity controls, slide-over drawer, and consolidated WhatsApp quotation generation.
- **WhatsApp Integration**: Direct enquiries routed to `https://wa.me/919010225000` (`+91 90102 25000`).

## Deployment Workflow (GitHub + Vercel)

1. Extract `ShivaSai-Enterprises-V4.zip`.
2. Copy your 8 supplied `.jpg` photographs into `ShivaSai-Enterprises/assets/images/`.
3. Open the `ShivaSai-Enterprises` folder in VS Code or your terminal.
4. Initialize Git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Shiva Sai Enterprises V4 website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
5. Log in to [Vercel](https://vercel.com/), click **Add New → Project**, and import your GitHub repository.
6. Leave Framework Preset as **Other** (static HTML/CSS/JS requires no build step) and click **Deploy**.
