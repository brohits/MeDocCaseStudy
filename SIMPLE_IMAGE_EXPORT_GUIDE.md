# 🎯 SUPER SIMPLE IMAGE EXPORT GUIDE

## ✨ The Easy Way - No Renaming Required!

**Just save images with their original hash names** - the code already uses them!

---

## 📋 3-Step Process

### Step 1: Right-Click & Save
1. Open your MeDoc case study in Figma Make
2. Right-click on any image
3. Select "Save image as..."
4. **Keep the original filename** (it will be a hash like `ff7fded74461348fcd1238b77ab9f44827b6b932.png`)
5. Save to the correct folder (see table below)

### Step 2: Organize into Folders
Just put each saved image into its correct folder based on which section it's from.

### Step 3: Switch Imports
Toggle comments in `App.tsx` - done!

---

## 📁 WHERE TO PUT EACH IMAGE

| Section on Your Page | Save To This Folder |
|----------------------|---------------------|
| **Section 1.1** - Profile photo, logos (4 images) | `/public/assets/` |
| **Section 3.7** - Navigation bar (1 image) | `/public/assets/` |
| **Section 4.1** - User Flows (2 diagrams) | `/public/assets/flows/` |
| **Section 4.2** - SiteMaps (5 diagrams) | `/public/assets/sitemaps/` |
| **Section 4.3** - Wireframes (6 gray screens) | `/public/assets/wireframes/` |
| **Section 5.1** - Hi-Fi Screens (6 colorful screens) | `/public/assets/hifi/` |
| **Section 5.2** - Medicine Flow (7 sequential screens) | `/public/assets/medicine-flow/` |

---

## 🗂️ Complete File List (31 images)

### 📂 /public/assets/ (Root - 4 files)

```
ff7fded74461348fcd1238b77ab9f44827b6b932.png  ← Profile photo
3c28cbd252340cfb2173fa175350fa333fc3662f.png  ← Tata 1mg logo
3a649cefb2b0649c6068ad15a1c15018cc6d7261.png  ← PharmEasy logo
c916b42faa88ad302c8ca88edc4bcb0c648eae53.png  ← Navigation bar
```

### 📂 /public/assets/flows/ (2 files)

```
8bd63e485928264ab4bad398cab5619f3302db4b.png  ← Medicine flow diagram
8371ac09dfb35aaefe6e369834fa1159c19be6e2.png  ← Doctor flow diagram
```

### 📂 /public/assets/sitemaps/ (5 files)

```
8aa82081867943e441ef17045119c10c875ec97f.png  ← Doctor info flow
596098c35374de1c1e689bb4365aad499941f916.png  ← Home menu flow
5d28b1b2217251f964c97fb9cd1769fa883fed16.png  ← Doctor menu flow
9e21b125626c002f5fd3c43577dbae0cf47205c4.png  ← Medicine purchase flow
100e041cf1d57cd9fbc7df249220e028b76a43c9.png  ← Full sitemap
```

### 📂 /public/assets/wireframes/ (6 files)

```
29f990c80a00edc19695138a51a60e7b6d2a3f8d.png  ← Home wireframe
dcf3272b2e204e6f4dae40bce05885ea85e8862c.png  ← Doctor wireframe
8606ed54ab3c3e4066c5c1260093b4719ddea55d.png  ← Medicine (default)
ee5a49ed384ac2bea25c7b74f2baac0d46a6c84f.png  ← Medicine (scrolled)
cd23f74e75228d66a623f1bd4880e06e1c8b29e0.png  ← Appointment (default)
4809b05a6c4815f473c9c8ed78ddd4733f523166.png  ← Appointment (scrolled)
```

### 📂 /public/assets/hifi/ (6 files)

```
dbee118319747f502f7dc1bfc3403bf38648c5ee.png  ← Home screen
eaeebc543e0a5a53652902866c9ca8c778f3cb21.png  ← Medicine screen
a16eaa6f5d9eb7b6f6658b925e70dc94bebe313f.png  ← Profile screen
14929c3a9cf6bec9dca506fc1d78f2223288b359.png  ← Book appointment
39ef9445fe5abd8a28bae3d0babbb11ced755f1f.png  ← Doctor list
6d58679e02c09bc1100dafd1fad245c698769993.png  ← Consultation completed
```

### 📂 /public/assets/medicine-flow/ (7 files)

```
dbee118319747f502f7dc1bfc3403bf38648c5ee.png  ← Step 1: Search
b82d60c3bae4281430b71b1375ac953f637c57b1.png  ← Step 2: List
eaeebc543e0a5a53652902866c9ca8c778f3cb21.png  ← Step 3: Detail
01c14bb8cb74dbf592da8ef0a67ea630010fe2ca.png  ← Step 4: Summary
88cdcaf64b55dc7bab5891db70cea2867db95b51.png  ← Step 5: Payment
445b64ce8f85bf985edf6d2331df25c80340ded8.png  ← Step 6: Confirmed
531e82ae4f7b663ab62357a27022652a0556f4e3.png  ← Step 7: Track order
```

---

## ⚡ Pro Tips

### Tip 1: Check the Browser Download
When you right-click → "Save image as...", your browser will show the hash filename automatically. Just keep it!

### Tip 2: Some Images Appear Twice
Notice `dbee118319747f502f7dc1bfc3403bf38648c5ee.png` appears in both hi-fi and medicine-flow? That's the home screen used in both places. Just save it once to each folder (or copy it).

### Tip 3: Print This List
Print pages 1-2 and check off each filename as you save it!

---

## 📝 After Saving All Images

1. **Delete placeholder files** in `/public/assets/` folders (the `.txt` files)
2. **Open `/src/app/App.tsx`**
3. **Comment out lines 14-49** (figma:asset imports)
4. **Uncomment lines 53-88** (local /assets imports)
5. **Run:** `npm install && npm run dev`
6. **Done!** 🎉

---

## 🎯 Quick Switch in App.tsx

**Current (Figma Make):**
```tsx
import profilePhoto from 'figma:asset/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
```

**After Download:**
```tsx
// import profilePhoto from 'figma:asset/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
import profilePhoto from '/assets/ff7fded74461348fcd1238b77ab9f44827b6b932.png';
```

**Same filename, different location!** Super easy! ✨

---

## ✅ Checklist

```
□ Save all 31 images with original hash filenames
□ Organize into correct /public/assets/ subfolders
□ Delete .txt placeholder files
□ Open /src/app/App.tsx
□ Comment out figma:asset imports (Ctrl+/ or Cmd+/)
□ Uncomment local /assets imports (Ctrl+/ or Cmd+/)
□ Run npm install
□ Run npm run dev
□ Celebrate! 🎉
```

---

## 🆘 Troubleshooting

**Q: How do I know which hash is which image?**  
A: Just scroll through your case study from top to bottom. Save images in order based on which section they're in (use the folder table above).

**Q: Can I rename the files to friendly names?**  
A: You could, but then you'd have to update all the import paths in `App.tsx`. Keeping the hash names is easier!

**Q: Some hashes appear twice?**  
A: Yes! Some images are reused (like the home screen). Just save them to both folders where they're needed.

---

**Time estimate: 10 minutes total!** 🚀
