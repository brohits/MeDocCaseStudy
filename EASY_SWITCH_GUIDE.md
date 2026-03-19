# Easy Switch Guide - Figma Make to Local

## ✅ What's Already Done

✓ Folder structure created in `/public/assets/`
✓ Both import versions added to `App.tsx`
✓ Organized by category (flows, sitemaps, wireframes, hifi, medicine-flow)

## 📁 Folder Structure

```
/public/assets/
├── profile-photo.png           (Your photo)
├── tata1mg-logo.png            (Competitor logo)
├── pharmeasy-logo.png          (Competitor logo)
├── navbar.png                  (Navigation bar)
├── /flows/                     (Section 4.1 - User Flows)
│   ├── medicine-flow.png
│   └── doctor-flow.png
├── /sitemaps/                  (Section 4.2 - SiteMap)
│   ├── doctor-info-flow.png
│   ├── home-menu-flow.png
│   ├── doctor-menu-flow.png
│   ├── medicine-purchase-flow.png
│   └── sitemap-full.png
├── /wireframes/                (Section 4.3 - Wireframes)
│   ├── wireframe-home.png
│   ├── wireframe-doctor.png
│   ├── wireframe-medicine-default.png
│   ├── wireframe-medicine-scrolled.png
│   ├── wireframe-doctor-appt-default.png
│   └── wireframe-doctor-appt-scrolled.png
├── /hifi/                      (Section 5.1 - Hi-Fi Screens)
│   ├── hifi-home.png
│   ├── hifi-medicine.png
│   ├── hifi-profile.png
│   ├── hifi-book-appointment.png
│   ├── hifi-doctor-list.png
│   └── hifi-consultation-completed.png
└── /medicine-flow/             (Section 5.2 - End-to-End Flow)
    ├── flow-medicine-search.png
    ├── flow-medicine-list.png
    ├── flow-medicine-detail.png
    ├── flow-order-summary.png
    ├── flow-payment.png
    ├── flow-order-confirmed.png
    └── flow-track-order.png
```

## 🚀 When You Download - 3 Simple Steps

### Step 1: Export Images from Figma Make
Right-click on each image in the browser and save them with the names above into their respective folders.

### Step 2: Open `/src/app/App.tsx` 

Find the imports section at the top (lines 4-100)

### Step 3: Switch the Comments

**Comment out the Figma Make imports:**
```tsx
// ---------- FIGMA MAKE IMPORTS (Active in Figma Make) ----------
// Profile & Logos
/*
import profilePhoto from 'figma:asset/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
import tata1mgLogo from 'figma:asset/3c28cbd252340cfb2173fa175350fa333fc3662f.png';
... all the figma:asset imports ...
*/
```

**Uncomment the Local imports:**
```tsx
// ---------- LOCAL IMPORTS (Uncomment after downloading) ----------
// Profile & Logos
import profilePhoto from '/assets/profile-photo.png';
import tata1mgLogo from '/assets/tata1mg-logo.png';
import pharmEasyLogo from '/assets/pharmeasy-logo.png';
// Navigation
import navbarImage from '/assets/navbar.png';
// User Flows (Section 4.1)
import medicineFlow from '/assets/flows/medicine-flow.png';
import doctorFlow from '/assets/flows/doctor-flow.png';
... rest of the local imports ...
```

## 💡 Quick Tip: Block Comment/Uncomment

Most code editors support block commenting:
- **Select all Figma imports** → Press `Ctrl+/` (or `Cmd+/` on Mac)
- **Select all Local imports** → Press `Ctrl+/` (or `Cmd+/` on Mac)

This toggles comments on/off instantly!

## ✅ Done!

Run `npm install && npm run dev` and your case study will work perfectly with local images!

## 📋 Checklist

```
□ Downloaded code from Figma Make
□ Exported all 31 images to correct folders
□ Commented out figma:asset imports in App.tsx
□ Uncommented local imports in App.tsx
□ Ran npm install && npm run dev
□ Verified all images load correctly
```

## 🆘 Troubleshooting

**Images not showing?**
1. Check files are in correct folders (see structure above)
2. Verify filenames match exactly (lowercase, hyphens, .png extension)
3. Make sure you deleted the .txt placeholder files
4. Confirm you uncommented the local imports in App.tsx
5. Hard refresh browser: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
