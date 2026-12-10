# Smart Looks Gallery — Real Justdial / Owner Photo Import

Source gallery (owner reference):
https://www.justdial.com/Vizianagaram/Smart-Looks-Beauty-Clinic-Near-Puvvada-School-Balaji-Nagar/9999P8922-8922-180303101349-W6W9_BZDET/gallery?tab=all&pselect=148570913&template=2&ncatid=&cat_b2b_flag=&mncatname=&bd=&isOpenAbd=&abd_btn=&vrsn=3.0&sname=&scat=&term=&area=&search=Smart-Looks-Beauty-Clinic-Near-Puvvada-School-Balaji-Nagar&abd_heading=

## Why manual import
Justdial gallery is JS-rendered and may restrict automated downloading. Do not use stock/AI images as real clinic work.
Only add photos you own or have permission to use (Smart Looks Justdial/owner originals).

## How to add the real ~200 gallery photos
1. Download/save the original Smart Looks photos you have permission to use (from Justdial owner access or original camera/WhatsApp files).
2. Place them into the matching folder:
   - `assets/images/gallery/hair-styling/`  (hairstyles, haircuts, styling, treatments)
   - `assets/images/gallery/makeup/`        (party/occasion makeup looks)
   - `assets/images/gallery/bridal/`        (bridal makeup, bridal looks, saree draping)
   - `assets/images/gallery/skin-care/`     (facials/skin/beauty care - only if verified)
   - `assets/images/gallery/salon/`         (salon/interior only if you want to show)
3. Use clear names: `bridal-01.jpg`, `makeup-01.jpg`, etc.
4. Update `src/config/business.js` -> `gallery` array (or add entries) with:
   `{ src: "./assets/images/gallery/bridal/bridal-01.jpg", thumb: "...", alt: "Bridal makeup by Smart Looks Beauty Clinic", category: "bridal", caption: "Bridal work" }`
5. Refresh site (Ctrl+Shift+R).

## Rules
- Do NOT add photos from other businesses.
- Do NOT add building/entrance photos as “client work”.
- Do NOT add stock/AI images as real work.
- Keep client privacy/consent in mind.
