# Shubham Pooja Samagri — Website & Mobile-Ready Web App

A complete, ready-to-customize e-commerce website and mobile-style storefront for selling fresh coconuts, agarbatti, pooja oils, cow ghee, camphor, cotton wicks, kumkum, haldi, brassware, and ready-made pooja combo kits.

No database, backend server, or paid software is required to run or customize this locally.

---

## 1. Folder Structure

```text
pooja_store_package/
├── index.html                    # Standalone, all-in-one website (double-click to open!)
├── source/
│   └── pooja_store_source.html   # Clean editable source file using external images
├── assets/
│   ├── hero.jpg                  # Hero banner image
│   ├── coconut.jpg               # Coconut category/product image
│   ├── agarbatti.jpg             # Agarbatti & dhoop image
│   ├── oil.jpg                   # Pooja oil & ghee image
│   ├── camphor.jpg               # Camphor & wicks image
│   └── essentials.jpg            # Kumkum, haldi & brassware image
├── README.md                     # This customization & launch guide
└── CUSTOMIZATION_CHECKLIST.md    # Quick pre-launch checklist
```

---

## 2. How to Run Locally on Your Computer

### Option A — Quickest (Zero Setup)
Double-click **`index.html`**. It opens directly in Chrome, Edge, Safari, or Firefox with all images, cart, filters, vendor details, and order receipts working immediately.

### Option B — Recommended When Editing `source/pooja_store_source.html`
1. Open the `pooja_store_package` folder in **VS Code** (free).
2. Install the **Live Server** extension (optional) and click **Go Live**, or open a terminal in this folder and run:
   ```bash
   python3 -m http.server 8000
   ```
3. Visit `http://localhost:8000/source/pooja_store_source.html` (or `http://localhost:8000/` for `index.html`).

---

## 3. How to Customize Your Vendor Details (Two Easy Ways)

### Way 1 — Directly in the Browser (Live Preview)
Open `index.html`, click **Edit Vendor Details** in the top bar (or inside the **Vendor Info** tab), fill in your real details, and click **Save Vendor Details**. This updates the header, hero card, vendor page, footer, checkout summary, printable receipt, and WhatsApp order message right away.

### Way 2 — Permanently in the Code (For Publishing to Customers)
Open `source/pooja_store_source.html` (or `index.html`) in VS Code / Notepad++ and search for `DEFAULT_VENDOR`:

```javascript
const DEFAULT_VENDOR = {
  storeName: "Your Shop Name Here",
  ownerName: "Owner Full Name",
  tagline: "Fresh Coconuts, Agarbatti, Pooja Oils & Sacred Essentials",
  address: "No. 12, Temple Street, Jayanagar, Bengaluru, Karnataka - 560011",
  phone: "+91 98XXXXXXXX",
  whatsapp: "+91 98XXXXXXXX",
  email: "yourshop@example.com",
  hours: "Daily: 6:00 AM – 9:00 PM",
  delivery: "Same-day delivery in Bengaluru (Free over ₹499)",
  upi: "yourupi@okicici",
  gst: "29XXXXXXXXXXXXX",
};
```

> **Tip:** Always include your country code in `whatsapp` (for example `+91 9876543210`) so WhatsApp order links open directly to your chat.

---

## 4. How to Add, Edit, or Remove Products & Prices

Search for `const PRODUCTS = [` in your HTML file. Each item follows this exact pattern:

```javascript
{
  id: "p17",                               // Unique short ID (never duplicate)
  name: "Brass Akhand Diya",               // Product title
  regional: "Traditional Deepa",           // Local / Hindi / Kannada subtitle
  category: "essentials",                  // coconuts | agarbatti | oil | camphor | essentials
  price: 240,                              // Price in INR (number only, no ₹ symbol)
  unit: "1 piece",                         // Pack size or weight
  image: IMAGES.essentials,                // Or a custom file like "../assets/diya.jpg"
  bestseller: true,                        // true shows it on the Home page
  highlights: ["Pure brass", "Long burn"], // Short bullet tags in product popup
  desc: "Short product description here.", // Shown when customer clicks the card
},
```

To customize the **Pooja Combo Kits**, search for `const POOJA_KITS = [` and edit the `name`, `price`, `mrp`, `badge`, or `items` list.

---

## 5. How to Replace Images with Your Own Shop Photos

1. Save your photos (JPG or PNG) inside the `assets/` folder.
2. Either **overwrite** the existing filenames (`coconut.jpg`, `agarbatti.jpg`, etc.) or add new filenames and update the `IMAGES` block near the top of `<script>` in `source/pooja_store_source.html`:
   ```javascript
   const IMAGES = {
     hero: "../assets/hero.jpg",
     coconut: "../assets/coconut.jpg",
     agarbatti: "../assets/agarbatti.jpg",
     oil: "../assets/oil.jpg",
     camphor: "../assets/camphor.jpg",
     essentials: "../assets/essentials.jpg",
   };
   ```
3. Recommended image sizes:
   - Hero banner: `1280 × 720` (16:9 landscape)
   - Product photos: `800 × 600` (4:3 landscape)

---

## 6. How to Change Colors, Delivery Fee & Gift Wrap

- **Colors:** Search for `tailwind.config = {` near the top of `<head>` and update hex values for `maroon`, `saffron`, `ivory`, and `cream`.
- **Delivery Fee & Free Delivery Threshold:** Search for `const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 40;` and change `499` (minimum order for free delivery) or `40` (flat delivery fee).
- **Festive Gift Wrap Fee:** Search for `state.giftWrap ? 25 : 0` and change `25` to your preferred amount.

---

## 7. How to Publish Online for Free (Website & Mobile App Shortcut)

1. Once you have updated `source/pooja_store_source.html`, rename it to `index.html` inside a clean folder alongside `assets/` (making sure image paths use `assets/filename.jpg` instead of `../assets/filename.jpg`).
2. **Netlify Drop (Easiest):** Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop your folder. You immediately get a live HTTPS website link you can share on WhatsApp.
3. **GitHub Pages or Vercel:** Upload the folder to a free GitHub repository and enable Pages (or import it into Vercel).
4. **Mobile App Feel:** Customers can open your live URL on Android Chrome or iOS Safari and tap **Add to Home Screen** to install it like an app icon.

---

## 8. Notes on Data Storage & Future Upgrades

- Because this is a front-end starter kit, cart items, favorites, edited vendor details, and order history are saved in the visitor's **browser (`localStorage`)**.
- To accept **real online payments automatically** (Razorpay / PhonePe gateway) or store orders in a central database, connect the checkout submit handler (`checkout-form`) to a backend service (such as Firebase, Supabase, or Node.js).
- For most local shops starting out, the built-in **WhatsApp Order + UPI ID** flow is already ready to receive real orders immediately.
