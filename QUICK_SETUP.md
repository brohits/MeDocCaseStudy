# Quick Setup Guide - For Downloaded Code

## ⚠️ IMPORTANT: This guide is for AFTER you download the code from Figma Make

The code currently uses `figma:asset` imports which only work in Figma Make. When you download the code, you need to follow these steps.

## Step 1: Download the code from Figma Make

Click the download button in Figma Make to export your project.

## Step 2: Create the assets directory

In your downloaded project root, create the public/assets directory:

```bash
mkdir -p public/assets
```

## Step 3: Export images from Figma Make

While viewing your page in Figma Make (before downloading), you can save the images by:

1. **Right-click on each image** in the browser
2. **Select "Save image as..."**
3. **Save with the corresponding filename** from the list below into `public/assets/`

## Required Images (31 files)

Copy this checklist and save it for reference:

```
□ profile-photo.png
□ tata1mg-logo.png
□ pharmeasy-logo.png
□ navbar.png
□ medicine-flow.png
□ doctor-flow.png
□ doctor-info-flow.png
□ home-menu-flow.png
□ doctor-menu-flow.png
□ medicine-purchase-flow.png
□ sitemap-full.png
□ wireframe-home.png
□ wireframe-doctor.png
□ wireframe-medicine-default.png
□ wireframe-medicine-scrolled.png
□ wireframe-doctor-appt-default.png
□ wireframe-doctor-appt-scrolled.png
□ hifi-home.png
□ hifi-medicine.png
□ hifi-profile.png
□ hifi-book-appointment.png
□ hifi-doctor-list.png
□ hifi-consultation-completed.png
□ flow-medicine-search.png
□ flow-medicine-list.png
□ flow-medicine-detail.png
□ flow-order-summary.png
□ flow-payment.png
□ flow-order-confirmed.png
□ flow-track-order.png
```

## Step 4: Update imports in App.tsx

After placing all images, you need to update the imports at the top of `/src/app/App.tsx`.

**Find this section (around lines 3-50):**

```tsx
// Profile & Logos
import profilePhoto from 'figma:asset/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
import tata1mgLogo from 'figma:asset/3c28cbd252340cfb2173fa175350fa333fc3662f.png';
// ... etc
```

**Replace ALL the imports with:**

```tsx
// Profile & Logos
import profilePhoto from '/assets/profile-photo.png';
import tata1mgLogo from '/assets/tata1mg-logo.png';
import pharmEasyLogo from '/assets/pharmeasy-logo.png';

// Navigation
import navbarImage from '/assets/navbar.png';

// User Flows (Section 4.1)
import medicineFlow from '/assets/medicine-flow.png';
import doctorFlow from '/assets/doctor-flow.png';

// SiteMap Flows (Section 4.2)
import doctorInfoFlow from '/assets/doctor-info-flow.png';
import homeMenuFlow from '/assets/home-menu-flow.png';
import doctorMenuFlow from '/assets/doctor-menu-flow.png';
import medicinePurchaseFlow from '/assets/medicine-purchase-flow.png';
import siteMapFull from '/assets/sitemap-full.png';

// Wireframes (Section 4.3)
import wireframeHome from '/assets/wireframe-home.png';
import wireframeDoctor from '/assets/wireframe-doctor.png';
import wireframeMedicineDefault from '/assets/wireframe-medicine-default.png';
import wireframeMedicineScrolled from '/assets/wireframe-medicine-scrolled.png';
import wireframeDoctorApptDefault from '/assets/wireframe-doctor-appt-default.png';
import wireframeDoctorApptScrolled from '/assets/wireframe-doctor-appt-scrolled.png';

// High-Fidelity Screens (Section 5.1)
import hifiHome from '/assets/hifi-home.png';
import hifiMedicine from '/assets/hifi-medicine.png';
import hifiProfile from '/assets/hifi-profile.png';
import hifiBookAppointment from '/assets/hifi-book-appointment.png';
import hifiDoctorList from '/assets/hifi-doctor-list.png';
import hifiConsultationCompleted from '/assets/hifi-consultation-completed.png';

// Medicine Purchase Flow (Section 5.2)
import flowMedicineSearch from '/assets/flow-medicine-search.png';
import flowMedicineList from '/assets/flow-medicine-list.png';
import flowMedicineDetail from '/assets/flow-medicine-detail.png';
import flowOrderSummary from '/assets/flow-order-summary.png';
import flowPayment from '/assets/flow-payment.png';
import flowOrderConfirmed from '/assets/flow-order-confirmed.png';
import flowTrackOrder from '/assets/flow-track-order.png';
```

## Step 5: Run your project

```bash
npm install
npm run dev
```

Your case study should now work perfectly with all images loading from your local directory!

## Troubleshooting

**Images showing broken?**
- Verify all 31 images are in `/public/assets/`
- Check filenames match exactly (lowercase, with hyphens)
- Ensure images are PNG format
- Try hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
- Check that you updated the imports in App.tsx

**Still getting figma:asset errors?**
- You forgot to update the imports in Step 4
- Open `/src/app/App.tsx` and replace all `figma:asset/...` with `/assets/...`

For detailed information, see `IMAGE_SETUP_GUIDE.md`
