# WORKORA Official Startup Website — Setup Checklist

This website is a fast, zero-build, responsive static website ready to open locally or deploy directly to Render Static Sites, Netlify, Vercel, or GitHub Pages.

## 1. Official WORKORA Logo (Exact Image)
Your exact uploaded logo is installed untouched at:
- `assets/workora-logo.jpg`

The navbar, hero section, footer, and browser tab favicon all display this exact image with original proportions (`object-fit: contain`) and zero colour filters or alterations.

## 2. Add Official Contact Details & Form Backend
Open `config.js` and replace the placeholders when ready:

- `contact.officialEmail` — e.g. `"contact@your-domain.com"`
- `contact.websiteUrl` — e.g. `"https://your-domain.com"`
- `contact.contactFormEndpoint` — real form endpoint URL (Formspree, Web3Forms, Basin, or your own backend API).
  - Until a real endpoint is set, the contact form validates all fields accurately and **refuses to fake a success message**, offering a **Copy Enquiry Summary** button instead.
- `social` — fill in verified LinkedIn, X, Instagram, or YouTube URLs.

## 3. Add Verified Founder Bios & Photos
- Save photos as:
  - `assets/founder-shubham.jpg`
  - `assets/founder-darshan.jpg`
- In `config.js`, add optional `bio` (string) and `skills` (array of strings) properties to each founder entry to replace the editable placeholders.

## 4. Local Preview
Open `index.html` directly in your browser, or serve the folder with:

```powershell
npx serve .
```
