SERVICE CARD IMAGES (Smart Looks)
================================
Mapping is controlled in src/config/business.js (services[].image / imageSource / imageIsStock).
Do not hardcode service image paths in HTML/JS components.

Current mapping:
- Bridal Makeup                 -> assets/images/gallery/work-2.jpg  (REAL Smart Looks Justdial listing photo)
- Party & Occasion Makeup       -> assets/images/gallery/work-1.jpg  (REAL Smart Looks Justdial listing photo)
- Hairstyling                   -> assets/images/gallery/work-3.jpg  (REAL Smart Looks Justdial listing photo)
- Saree Draping                 -> assets/images/services/stock-saree-draping.jpg (TEMPORARY licensed stock, Unsplash License; NOT Smart Looks work)
- Pre-Wedding & Photoshoot      -> assets/images/services/stock-prewedding-makeup.jpg (TEMPORARY licensed stock, Unsplash License; NOT Smart Looks work)

Temporary stock provenance (Unsplash License, https://unsplash.com/license):
- stock-saree-draping.jpg      <- https://images.unsplash.com/photo-1610030469983-98e550d6193c (downloaded, resized/cropped via Unsplash params)
- stock-prewedding-makeup.jpg  <- https://images.unsplash.com/photo-1531746020798-e6953c6e8e04 (downloaded, resized/cropped via Unsplash params)

To replace with authentic Smart Looks photos:
1. Add the owner-authorized photo into assets/images/services/ (or gallery folder).
2. Update the service entry `image`, `imageAlt`, `imageSource` ("Smart Looks — owner photo"), `imageIsStock: false` in src/config/business.js.
3. Keep service-card images service-specific. Do NOT use interiors/signboards/salon chairs as service-card images.
4. Do NOT present stock/AI/other-business images as Smart Looks client work.
