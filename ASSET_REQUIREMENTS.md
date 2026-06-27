# Landing Page Asset Requirements

Based on `/oetakstudio/docs/design/landing-page-v1.png`.

> All new assets should be placed under `public/images/landing/`.
> Existing reusable assets are listed at the bottom of this document.

---

## New Assets Required

---

### 1. Hero Illustration

| Field                      | Value                                                                                                                                                                                                                                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**                | Central visual of the landing page. A flat-vector, faceless standing figure (woman in green abaya + hijab) in front of a large green mosque dome. No face features (no eyes, nose, or mouth).                                                                                                                                  |
| **Used in**                | Hero section — right panel                                                                                                                                                                                                                                                                                                     |
| **Format**                 | SVG                                                                                                                                                                                                                                                                                                                            |
| **Dimensions**             | 640 × 700 px (viewBox)                                                                                                                                                                                                                                                                                                         |
| **Transparent background** | Yes                                                                                                                                                                                                                                                                                                                            |
| **Responsive**             | Yes — scales with container via `width: 100%`                                                                                                                                                                                                                                                                                  |
| **Reusable elsewhere**     | No                                                                                                                                                                                                                                                                                                                             |
| **Suggested filename**     | `hero-illustration.svg`                                                                                                                                                                                                                                                                                                        |
| **Final path**             | `public/images/landing/hero-illustration.svg`                                                                                                                                                                                                                                                                                  |
| **Notes**                  | The figure is full-body, facing slightly to the left. The dome sits behind/below the figure. No box or card frame around it — it floats directly on the section background. Small UI feature-chip decorations may float near the figure if included in the design export. The figure must be faceless per project requirement. |

---

### 2. Arabic Language Scene

| Field                      | Value                                                                                                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**                | Illustration inside the "Bahasa Arab" card in the Two Languages section. Shows a mosque/dome scene with warm green tones.                                                    |
| **Used in**                | Two Languages section — left card (Arabic)                                                                                                                                   |
| **Format**                 | SVG                                                                                                                                                                          |
| **Dimensions**             | 560 × 280 px (viewBox)                                                                                                                                                       |
| **Transparent background** | Yes                                                                                                                                                                          |
| **Responsive**             | Yes — fills card width                                                                                                                                                       |
| **Reusable elsewhere**     | Potentially on a dedicated Arabic curriculum page                                                                                                                            |
| **Suggested filename**     | `scene-arabic.svg`                                                                                                                                                           |
| **Final path**             | `public/images/landing/scene-arabic.svg`                                                                                                                                     |
| **Notes**                  | Flat-vector style, green/warm color scheme matching the card's dark green background. Includes dome, minarets, and possibly Arabic text card elements visible in the design. |

---

### 3. English Language Scene

| Field                      | Value                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**                | Illustration inside the "Bahasa Inggris" card in the Two Languages section. Shows a British/London landmark (appears to be a clock tower / Big Ben style).       |
| **Used in**                | Two Languages section — right card (English)                                                                                                                     |
| **Format**                 | SVG                                                                                                                                                              |
| **Dimensions**             | 560 × 280 px (viewBox)                                                                                                                                           |
| **Transparent background** | Yes                                                                                                                                                              |
| **Responsive**             | Yes — fills card width                                                                                                                                           |
| **Reusable elsewhere**     | Potentially on a dedicated English curriculum page                                                                                                               |
| **Suggested filename**     | `scene-english.svg`                                                                                                                                              |
| **Final path**             | `public/images/landing/scene-english.svg`                                                                                                                        |
| **Notes**                  | Flat-vector style, neutral/blue-purple tones matching the card's lighter background. Includes the landmark silhouette and possibly an English text card element. |

---

### 4. Feature Icon — Kosa Kata & Tata Bahasa

| Field                      | Value                                                                                                                                                                                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**                | Icon for the third feature card ("Kosa Kata & Tata Bahasa") in the Features section.                                                                                                                                                                                     |
| **Used in**                | Features section — card 3 of 5                                                                                                                                                                                                                                           |
| **Format**                 | PNG                                                                                                                                                                                                                                                                      |
| **Dimensions**             | 512 × 512 px                                                                                                                                                                                                                                                             |
| **Transparent background** | Yes                                                                                                                                                                                                                                                                      |
| **Responsive**             | No — rendered at fixed 56 × 56 px display size                                                                                                                                                                                                                           |
| **Reusable elsewhere**     | Yes — vocabulary/words feature anywhere in the app                                                                                                                                                                                                                       |
| **Suggested filename**     | `icon_vocabulary.png`                                                                                                                                                                                                                                                    |
| **Final path**             | `public/images/icon_vocabulary.png`                                                                                                                                                                                                                                      |
| **Notes**                  | Must match the visual style of the existing icons (`icon_ai.png`, `icon_headphone.png`, `icon_target.png`). The design appears to show a book or word-bubble style icon. Place alongside existing icons (not in `landing/` subdirectory) to keep icon naming consistent. |

---

### 5. Feature Icon — Progress & Statistik

| Field                      | Value                                                                                                                                                                                  |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**                | Icon for the fifth feature card ("Progress & Statistik") in the Features section.                                                                                                      |
| **Used in**                | Features section — card 5 of 5                                                                                                                                                         |
| **Format**                 | PNG                                                                                                                                                                                    |
| **Dimensions**             | 512 × 512 px                                                                                                                                                                           |
| **Transparent background** | Yes                                                                                                                                                                                    |
| **Responsive**             | No — rendered at fixed 56 × 56 px display size                                                                                                                                         |
| **Reusable elsewhere**     | Yes — progress/stats feature anywhere in the app                                                                                                                                       |
| **Suggested filename**     | `icon_progress.png`                                                                                                                                                                    |
| **Final path**             | `public/images/icon_progress.png`                                                                                                                                                      |
| **Notes**                  | Must match the visual style of the existing icons. The design appears to show a bar chart or upward-trend graph icon. Place alongside existing icons (not in `landing/` subdirectory). |

---

### 6. Trust / Partner Logos

| Field                      | Value                                                                                                                                                                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**                | Row of institutional or partner logos shown below the hero CTA buttons, under a "Dipercaya oleh" label.                                                                                                                           |
| **Used in**                | Hero section — below the two CTA buttons                                                                                                                                                                                          |
| **Format**                 | SVG (preferred) or PNG                                                                                                                                                                                                            |
| **Dimensions**             | Each logo: max 160 × 48 px display size. Export at 2× (320 × 96 px) for PNG.                                                                                                                                                      |
| **Transparent background** | Yes                                                                                                                                                                                                                               |
| **Responsive**             | Yes — logos wrap or scroll horizontally on small screens                                                                                                                                                                          |
| **Reusable elsewhere**     | Possibly on an "About" or "Partners" page                                                                                                                                                                                         |
| **Suggested filenames**    | `partner-01.svg`, `partner-02.svg`, … (one file per logo)                                                                                                                                                                         |
| **Final paths**            | `public/images/landing/partner-01.svg`, `partner-02.svg`, …                                                                                                                                                                       |
| **Notes**                  | These logos come from the client / partner organizations and must be sourced externally. The design shows approximately 3–5 logos. Until real assets are provided, this section can be omitted or replaced with placeholder text. |

---

### 7. Google Play Store Badge

| Field                      | Value                                                                                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**                | Download badge for the Android app, shown below the CTA section.                                                                                                       |
| **Used in**                | CTA section — below the two action buttons                                                                                                                             |
| **Format**                 | SVG                                                                                                                                                                    |
| **Dimensions**             | 200 × 60 px display size                                                                                                                                               |
| **Transparent background** | Yes                                                                                                                                                                    |
| **Responsive**             | No — fixed badge size                                                                                                                                                  |
| **Reusable elsewhere**     | Yes — any page that promotes the app                                                                                                                                   |
| **Suggested filename**     | `badge-google-play.svg`                                                                                                                                                |
| **Final path**             | `public/images/landing/badge-google-play.svg`                                                                                                                          |
| **Notes**                  | Use the official Google Play badge SVG from Google's brand guidelines. Do not redraw. Must match the language used in the app (Indonesian: "Dapatkan di Google Play"). |

---

### 8. Apple App Store Badge

| Field                      | Value                                                                                        |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| **Purpose**                | Download badge for the iOS app, shown below the CTA section alongside the Google Play badge. |
| **Used in**                | CTA section — below the two action buttons                                                   |
| **Format**                 | SVG                                                                                          |
| **Dimensions**             | 200 × 60 px display size                                                                     |
| **Transparent background** | Yes                                                                                          |
| **Responsive**             | No — fixed badge size                                                                        |
| **Reusable elsewhere**     | Yes — any page that promotes the app                                                         |
| **Suggested filename**     | `badge-app-store.svg`                                                                        |
| **Final path**             | `public/images/landing/badge-app-store.svg`                                                  |
| **Notes**                  | Use the official Apple App Store badge SVG from Apple's marketing guidelines. Do not redraw. |

---

### 9. Testimonial Avatar Placeholder

| Field                      | Value                                                                                                                                                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**                | Faceless avatar shown in each testimonial card (a plain circle with no facial features, colored background).                                                                                                                                |
| **Used in**                | Testimonials section — each testimonial card                                                                                                                                                                                                |
| **Format**                 | SVG                                                                                                                                                                                                                                         |
| **Dimensions**             | 48 × 48 px (viewBox)                                                                                                                                                                                                                        |
| **Transparent background** | No — uses a colored fill as the avatar background                                                                                                                                                                                           |
| **Responsive**             | No — fixed size                                                                                                                                                                                                                             |
| **Reusable elsewhere**     | Yes — any place requiring a generic user avatar                                                                                                                                                                                             |
| **Suggested filename**     | `avatar-placeholder.svg`                                                                                                                                                                                                                    |
| **Final path**             | `public/images/landing/avatar-placeholder.svg`                                                                                                                                                                                              |
| **Notes**                  | A simple circle (head silhouette) with a shoulder arc below it. No eyes, nose, or mouth. Use 2–3 color variants if the design shows distinct avatars per card. Can be inlined as JSX SVG instead of a file if only 1–2 variants are needed. |

---

## Existing Assets — Reuse as-is

These files already exist in `public/` and require no changes.

| Asset                   | Current path                        | Used in landing page                                                                |
| ----------------------- | ----------------------------------- | ----------------------------------------------------------------------------------- |
| Kaifa logo              | `public/kaifa.svg`                  | Navbar (left), Footer (left)                                                        |
| Feature: AI Companion   | `public/images/icon_ai.png`         | Features section — card 1                                                           |
| Feature: Listening      | `public/images/icon_headphone.png`  | Features section — card 2                                                           |
| Feature: Tes Interaktif | `public/images/icon_target.png`     | Features section — card 4                                                           |
| Mic icon                | `public/images/icon_microphone.png` | Not in the 5 features shown in the design. Available for reuse elsewhere if needed. |

---

## Summary Table

| #   | Asset                         | Status                             | Format  | Path                                           |
| --- | ----------------------------- | ---------------------------------- | ------- | ---------------------------------------------- |
| 1   | Hero illustration             | **New — needs export from design** | SVG     | `public/images/landing/hero-illustration.svg`  |
| 2   | Arabic language scene         | **New — needs export from design** | SVG     | `public/images/landing/scene-arabic.svg`       |
| 3   | English language scene        | **New — needs export from design** | SVG     | `public/images/landing/scene-english.svg`      |
| 4   | Icon: Kosa Kata & Tata Bahasa | **New — needs export from design** | PNG     | `public/images/icon_vocabulary.png`            |
| 5   | Icon: Progress & Statistik    | **New — needs export from design** | PNG     | `public/images/icon_progress.png`              |
| 6   | Trust / partner logos         | **Needs sourcing from client**     | SVG/PNG | `public/images/landing/partner-*.svg`          |
| 7   | Google Play badge             | **Download from Google brand kit** | SVG     | `public/images/landing/badge-google-play.svg`  |
| 8   | App Store badge               | **Download from Apple brand kit**  | SVG     | `public/images/landing/badge-app-store.svg`    |
| 9   | Testimonial avatar            | **Simple — can be inlined SVG**    | SVG     | `public/images/landing/avatar-placeholder.svg` |
| —   | Kaifa logo                    | Exists                             | SVG     | `public/kaifa.svg`                             |
| —   | icon_ai.png                   | Exists                             | PNG     | `public/images/icon_ai.png`                    |
| —   | icon_headphone.png            | Exists                             | PNG     | `public/images/icon_headphone.png`             |
| —   | icon_target.png               | Exists                             | PNG     | `public/images/icon_target.png`                |
