# MeDoc Healthcare App - UX Case Study

A comprehensive UX case study showcasing the design process for MeDoc, a healthcare application that connects patients with doctors and provides medicine purchasing capabilities.

**Designer:** Rohit Shrivastava

## 🎯 About This Project

This is a portfolio case study page built with React and Tailwind CSS, featuring:
- Complete design process documentation
- User research and personas
- Information architecture and user flows
- Wireframes and high-fidelity mockups
- Style design system
- End-to-end flow demonstrations

## 📦 Two Ways to Use This Code

### 1️⃣ In Figma Make (Current)
✅ **Currently working** - All images load via `figma:asset` imports

### 2️⃣ After Download (Local Development)
📋 **Follow setup guide** - Switch to local images (super easy!)

## 🚀 Quick Start After Download

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

⚠️ **IMPORTANT:** Images won't work yet! Follow the setup below.

## 📸 Image Setup (Required for Download)

The code currently uses `figma:asset` imports that only work in Figma Make.
After downloading, you need to switch to local images.

### Quick Setup (3 Steps)

1. **Export 31 images** from Figma Make and place in `/public/assets/` folders
2. **Switch imports** in `/src/app/App.tsx` (comment figma, uncomment local)
3. **Run** `npm run dev`

### 📚 Detailed Guides

Choose the guide that fits your style:

- **`DOWNLOAD_INSTRUCTIONS.md`** ← START HERE (Step-by-step walkthrough)
- **`EASY_SWITCH_GUIDE.md`** (Visual folder structure + quick tips)
- **`IMAGE_SETUP_GUIDE.md`** (Complete image descriptions)

All guides explain the same process - pick whichever is clearest for you!

## 📁 Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── App.tsx                    # Main case study page
│   │   └── components/                # Reusable components
│   └── styles/                        # CSS and theme files
├── public/
│   └── assets/                        # Place images here ⭐
│       ├── README.md                  # Asset placement guide
│       ├── profile-photo.png          # Your images go here
│       ├── flows/                     # User flow images
│       ├── sitemaps/                  # Sitemap images
│       ├── wireframes/                # Wireframe images
│       ├── hifi/                      # High-fidelity screens
│       └── medicine-flow/             # Flow sequence images
├── DOWNLOAD_INSTRUCTIONS.md           # Main setup guide
├── EASY_SWITCH_GUIDE.md              # Quick reference
└── IMAGE_SETUP_GUIDE.md              # Detailed image info
```

## 🎨 Tech Stack

- **React** - UI framework
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons

## 📱 Case Study Sections

1. **Project Overview** (1.1-1.3)
   - Introduction, Objectives, Competitive Analysis

2. **User Research** (2.1-2.6)
   - Personas, Pain Points, User Needs, User Stories

3. **Style Design** (3.1-3.7)
   - Color System, Typography, Illustrations, Layout & Navigation

4. **Information Architecture** (4.1-4.3)
   - User Flows, SiteMap, Wireframes

5. **Core UI Screens** (5.1)
   - High-fidelity mockups

6. **End-to-End Flows** (5.2)
   - Medicine purchase journey

7. **Design Impact** (6.1-6.2)
   - Key achievements and metrics

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🆘 Troubleshooting

### Images not loading after download?

**Problem:** `figma:asset` imports don't work locally  
**Solution:** Follow `DOWNLOAD_INSTRUCTIONS.md` to switch to local imports

### Build errors about figma:asset?

**Problem:** Figma imports still active  
**Solution:** Comment out figma imports, uncomment local imports in `App.tsx`

### All images show broken?

**Problem:** Images not in correct folders  
**Solution:** Check `/public/assets/README.md` for folder structure

## 📄 License

This is a portfolio project. Feel free to use as inspiration for your own case studies.

## 👤 Contact

**Rohit Shrivastava**  
[Add your contact information here]

---

## ✅ Post-Download Checklist

```
□ npm install completed
□ Exported 31 images from Figma Make
□ Placed images in /public/assets/ folders
□ Deleted .txt placeholder files in assets
□ Switched imports in App.tsx (see DOWNLOAD_INSTRUCTIONS.md)
□ npm run dev working
□ All images loading correctly
□ Ready to deploy! 🚀
```

---

**Need help?** Check the guide files in the root directory. They all explain the same setup process in different formats.
