# 📥 DOWNLOAD INSTRUCTIONS - MeDoc Case Study

## ✨ Super Simple Setup (10 Minutes Total!)

**Great news!** The code uses the **original hash filenames** from Figma Make, so you don't need to rename anything!

---

## 🎯 Overview: 3 Easy Steps

1. **Export images** from Figma Make (10 min) - keep original names!
2. **Switch imports** in App.tsx (30 sec) - toggle comments
3. **Run the project** (1 min) - npm install & dev

**Total time: ~10-15 minutes** ✨

---

## 📸 STEP 1: Export Images (10 minutes)

### The Easy Way

1. **Open** your MeDoc case study in Figma Make
2. **Scroll through** from Section 1.1 to Section 5.2
3. **Right-click** each image you see
4. **Select** "Save image as..."
5. **Keep the original hash filename** (like `ff7fded74461348fcd1238b77ab9f44827b6b932.png`)
6. **Save to** the correct folder based on the section

---

### 📁 Where to Save Each Image

| Section You're Looking At | Save Images To |
|---------------------------|----------------|
| **1.1** - Profile & logos (4 images) | `/public/assets/` |
| **3.7** - Navigation (1 image) | `/public/assets/` |
| **4.1** - User Flows (2 diagrams) | `/public/assets/flows/` |
| **4.2** - SiteMaps (5 diagrams) | `/public/assets/sitemaps/` |
| **4.3** - Wireframes (6 screens) | `/public/assets/wireframes/` |
| **5.1** - Hi-Fi Screens (6 screens) | `/public/assets/hifi/` |
| **5.2** - Medicine Flow (7 screens) | `/public/assets/medicine-flow/` |

**Total: 31 images**

---

### 📋 Complete Image List

<details>
<summary><strong>Click to expand full list of all 31 hash filenames</strong></summary>

#### 📂 /public/assets/ (4 files)
```
ff7fded74461348fcd1238b77ab9f44827b6b932.png  ← Profile photo
3c28cbd252340cfb2173fa175350fa333fc3662f.png  ← Tata 1mg logo
3a649cefb2b0649c6068ad15a1c15018cc6d7261.png  ← PharmEasy logo
c916b42faa88ad302c8ca88edc4bcb0c648eae53.png  ← Navigation bar
```

#### 📂 /public/assets/flows/ (2 files)
```
8bd63e485928264ab4bad398cab5619f3302db4b.png  ← Medicine flow
8371ac09dfb35aaefe6e369834fa1159c19be6e2.png  ← Doctor flow
```

#### 📂 /public/assets/sitemaps/ (5 files)
```
8aa82081867943e441ef17045119c10c875ec97f.png  ← Doctor info
596098c35374de1c1e689bb4365aad499941f916.png  ← Home menu
5d28b1b2217251f964c97fb9cd1769fa883fed16.png  ← Doctor menu
9e21b125626c002f5fd3c43577dbae0cf47205c4.png  ← Medicine purchase
100e041cf1d57cd9fbc7df249220e028b76a43c9.png  ← Full sitemap
```

#### 📂 /public/assets/wireframes/ (6 files)
```
29f990c80a00edc19695138a51a60e7b6d2a3f8d.png  ← Home
dcf3272b2e204e6f4dae40bce05885ea85e8862c.png  ← Doctor
8606ed54ab3c3e4066c5c1260093b4719ddea55d.png  ← Medicine (default)
ee5a49ed384ac2bea25c7b74f2baac0d46a6c84f.png  ← Medicine (scrolled)
cd23f74e75228d66a623f1bd4880e06e1c8b29e0.png  ← Appointment (default)
4809b05a6c4815f473c9c8ed78ddd4733f523166.png  ← Appointment (scrolled)
```

#### 📂 /public/assets/hifi/ (6 files)
```
dbee118319747f502f7dc1bfc3403bf38648c5ee.png  ← Home
eaeebc543e0a5a53652902866c9ca8c778f3cb21.png  ← Medicine
a16eaa6f5d9eb7b6f6658b925e70dc94bebe313f.png  ← Profile
14929c3a9cf6bec9dca506fc1d78f2223288b359.png  ← Book appointment
39ef9445fe5abd8a28bae3d0babbb11ced755f1f.png  ← Doctor list
6d58679e02c09bc1100dafd1fad245c698769993.png  ← Consultation completed
```

#### 📂 /public/assets/medicine-flow/ (7 files)
```
dbee118319747f502f7dc1bfc3403bf38648c5ee.png  ← Search
b82d60c3bae4281430b71b1375ac953f637c57b1.png  ← List
eaeebc543e0a5a53652902866c9ca8c778f3cb21.png  ← Detail
01c14bb8cb74dbf592da8ef0a67ea630010fe2ca.png  ← Summary
88cdcaf64b55dc7bab5891db70cea2867db95b51.png  ← Payment
445b64ce8f85bf985edf6d2331df25c80340ded8.png  ← Confirmed
531e82ae4f7b663ab62357a27022652a0556f4e3.png  ← Track
```

</details>

---

### 💡 Pro Tips

- **Keep original names**: When you right-click → "Save as...", the browser shows the hash filename. Just keep it!
- **Some images repeat**: A few hashes appear twice (like the home screen used in both hi-fi and medicine-flow). Save them to both folders.
- **Go in order**: Start at Section 1.1 and work your way down to 5.2

---

## 🔧 STEP 2: Switch Imports (30 seconds)

### Quick Method

1. **Open** `/src/app/App.tsx`
2. **Select** lines 14-49 (figma:asset imports)
3. **Comment out** with `Ctrl+/` (Windows) or `Cmd+/` (Mac)
4. **Select** lines 53-88 (local imports)
5. **Uncomment** with `Ctrl+/` or `Cmd+/`
6. **Save** the file

---

### What Changes

**BEFORE (Figma Make - lines 14-49):**
```tsx
import profilePhoto from 'figma:asset/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
import tata1mgLogo from 'figma:asset/3c28cbd252340cfb2173fa175350fa333fc3662f.png';
// ... etc
```

**AFTER (Local - lines 53-88):**
```tsx
// import profilePhoto from 'figma:asset/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
// import tata1mgLogo from 'figma:asset/3c28cbd252340cfb2173fa175350fa333fc3662f.png';
// ... etc (commented out)

// Uncomment these:
import profilePhoto from '/assets/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
import tata1mgLogo from '/assets/3c28cbd252340cfb2173fa175350fa333fc3662f.png';
// ... etc
```

**Notice:** Same filenames, just different location (`figma:asset` → `/assets`)! ✨

---

## ▶️ STEP 3: Run the Project (1 minute)

### Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Expected Result

```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Open** `http://localhost:5173/` in your browser and see your case study! 🎉

---

## ✅ Final Checklist

```
□ Exported 31 images from Figma Make with original hash names
□ Organized images into /public/assets/ subfolders
□ Deleted .txt placeholder files
□ Opened /src/app/App.tsx
□ Commented out figma:asset imports (lines 14-49)
□ Uncommented local /assets imports (lines 53-88)
□ Saved App.tsx
□ Ran npm install
□ Ran npm run dev
□ Opened http://localhost:5173/
□ All images loading correctly! 🎉
```

---

## 🆘 Troubleshooting

### Images not loading?

**Check:**
1. ✅ Images are in correct folders (`/public/assets/`, `/public/assets/flows/`, etc.)
2. ✅ Filenames exactly match the hash names (case-sensitive!)
3. ✅ Local imports are uncommented in `App.tsx`
4. ✅ Figma imports are commented out in `App.tsx`
5. ✅ Dev server is running (`npm run dev`)

### Wrong filename?

If you see an error like `Cannot find module '/assets/xyz.png'`:
- Check the import line in `App.tsx`
- Check the actual filename in your `/public/assets/` folder
- Make sure they match exactly!

### Still stuck?

1. Check `SIMPLE_IMAGE_EXPORT_GUIDE.md` for detailed file list
2. Verify folder structure in `/public/assets/README.md`
3. Make sure all 31 images are present

---

## 🚀 Deployment Ready!

Once everything works locally, you can deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop the `dist` folder
- **GitHub Pages**: Build with `npm run build`

Your case study is production-ready! 🎊

---

## 📚 Other Helpful Guides

- **SIMPLE_IMAGE_EXPORT_GUIDE.md** - Detailed file list with descriptions
- **START_HERE.md** - Quick overview
- **README.md** - Project documentation
- **GUIDE_INDEX.md** - Index of all guides

---

**Questions?** Check the other guides or open an issue! Happy building! ✨
