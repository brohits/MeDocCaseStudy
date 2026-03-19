# Image Setup Guide for MeDoc Case Study

## Overview
This document explains how to set up all the images needed for the MeDoc case study page when running locally.

## Directory Structure
Create the following directory structure in your project:

```
/public/
  /assets/
    profile-photo.png
    tata1mg-logo.png
    pharmeasy-logo.png
    navbar.png
    medicine-flow.png
    doctor-flow.png
    doctor-info-flow.png
    home-menu-flow.png
    doctor-menu-flow.png
    medicine-purchase-flow.png
    sitemap-full.png
    wireframe-home.png
    wireframe-doctor.png
    wireframe-medicine-default.png
    wireframe-medicine-scrolled.png
    wireframe-doctor-appt-default.png
    wireframe-doctor-appt-scrolled.png
    hifi-home.png
    hifi-medicine.png
    hifi-profile.png
    hifi-book-appointment.png
    hifi-doctor-list.png
    hifi-consultation-completed.png
    flow-medicine-search.png
    flow-medicine-list.png
    flow-medicine-detail.png
    flow-order-summary.png
    flow-payment.png
    flow-order-confirmed.png
    flow-track-order.png
```

## Image List with Descriptions

### Profile & Logos (Section 1.1)
- **profile-photo.png** - Profile photo of Rohit Shrivastava
- **tata1mg-logo.png** - Tata 1mg competitor logo
- **pharmeasy-logo.png** - PharmEasy competitor logo

### Navigation (Section 3.7)
- **navbar.png** - Bottom navigation bar design

### User Flows (Section 4.1)
- **medicine-flow.png** - Medicine searching to purchasing flow diagram
- **doctor-flow.png** - Doctor searching to appointment booking flow diagram

### SiteMap Flows (Section 4.2)
- **doctor-info-flow.png** - Doctor appointment flow diagram
- **home-menu-flow.png** - Home menu navigation flow
- **doctor-menu-flow.png** - Doctor menu navigation flow
- **medicine-purchase-flow.png** - Medicine purchase flow diagram
- **sitemap-full.png** - (Optional backup - full sitemap image)

### Wireframes (Section 4.3)
- **wireframe-home.png** - Home screen wireframe
- **wireframe-doctor.png** - Doctor screen wireframe
- **wireframe-medicine-default.png** - Medicine screen wireframe (default state)
- **wireframe-medicine-scrolled.png** - Medicine screen wireframe (scrolled state)
- **wireframe-doctor-appt-default.png** - Doctor appointment wireframe (default state)
- **wireframe-doctor-appt-scrolled.png** - Doctor appointment wireframe (scrolled state)

### High-Fidelity Screens (Section 5.1)
- **hifi-home.png** - High-fidelity home screen
- **hifi-medicine.png** - High-fidelity medicine screen
- **hifi-profile.png** - High-fidelity profile screen
- **hifi-book-appointment.png** - High-fidelity book appointment screen
- **hifi-doctor-list.png** - High-fidelity doctor list screen
- **hifi-consultation-completed.png** - High-fidelity consultation completed screen

### Medicine Purchase Flow (Section 5.2)
- **flow-medicine-search.png** - Medicine search screen
- **flow-medicine-list.png** - Medicine list screen
- **flow-medicine-detail.png** - Medicine detail screen
- **flow-order-summary.png** - Order summary screen
- **flow-payment.png** - Payment screen
- **flow-order-confirmed.png** - Order confirmed screen
- **flow-track-order.png** - Track order screen

## Setup Instructions

1. **Create the public directory** (if it doesn't exist):
   ```bash
   mkdir -p public/assets
   ```

2. **Export your images from Figma**:
   - Export all screens, flows, and wireframes as PNG files
   - Use the filenames listed above
   - Recommended resolution: 2x for retina displays

3. **Place images in the assets folder**:
   - Copy all exported images to `/public/assets/`
   - Ensure filenames match exactly as listed above

4. **Verify setup**:
   - Make sure all 31 image files are in place
   - Check that filenames are lowercase with hyphens (kebab-case)
   - Verify images are in PNG format

## Running Locally

Once all images are in place, you can run the project:

```bash
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## Troubleshooting

### Images not loading?
- Check the browser console for 404 errors
- Verify the image filename matches exactly (case-sensitive)
- Ensure images are in `/public/assets/` directory
- Clear browser cache and reload

### Image quality issues?
- Export images at 2x resolution from Figma
- Use PNG format for better quality
- Consider using WebP format for better compression (rename in code)

## Alternative: Using Your Own Images

If you want to use different images or placeholders:

1. Replace any image in `/public/assets/` with your own
2. Keep the same filename, or
3. Update the import path in `/src/app/App.tsx`

For example, to change the profile photo:
```tsx
// In App.tsx, the import is:
import profilePhoto from '/assets/profile-photo.png';

// To use a different file, either:
// Option 1: Replace /public/assets/profile-photo.png with your image
// Option 2: Update the import path:
import profilePhoto from '/assets/my-new-photo.png';
```
