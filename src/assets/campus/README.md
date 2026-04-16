# Campus Photos - Asset Placement Guide

This folder contains the campus photos used in the CampusGallery component on the Landing page.

## 📸 IMPORTANT: Image Location

**Place your images in:** `public/assets/campus/` (NOT in `src/assets/campus/`)

```
public/
└── assets/
    └── campus/
        ├── building-1.jpg
        ├── building-2.jpg
        ├── gate.jpg
        └── building-3.jpg
```

## 📸 Image Files Required

Place these 4 images in `public/assets/campus/`:

### 1. **building-1.jpg**
- Photo: Pink/Red colored building (Main Academic Building)
- Size: 400×500px minimum
- The vibrant colored building photo
- Will appear in top-left area of hero section

### 2. **building-2.jpg**
- Photo: White multi-story building with courtyard
- Size: 400×500px minimum
- Academic complex view
- Will appear in top-right area

### 3. **gate.jpg**
- Photo: Campus entrance gate with "DYP DPU" signage
- Size: 400×500px minimum
- Main campus entrance
- Will appear in middle-left area

### 4. **building-3.jpg**
- Photo: Colorful building with playground/sports area
- Size: 400×500px minimum
- Campus with colorful details
- Will appear in middle-right area

## 🎨 Image Specifications

- **Format**: JPG (recommended) or PNG
- **Dimensions**: 400×500px (portrait) minimum
- **File Size**: Under 150KB each (optimize for web)
- **Quality**: High resolution, clear, well-lit
- **Content**: Campus buildings, gates, outdoor areas

## 📁 Correct Folder Structure

```
WhereIsMyStuff/
├── src/
│   └── assets/
│       └── campus/
│           └── README.md    (This file - for reference)
├── public/
│   └── assets/
│       └── campus/
│           ├── building-1.jpg      ✅ PUT IMAGES HERE
│           ├── building-2.jpg
│           ├── gate.jpg
│           └── building-3.jpg
└── ...
```

## 🖼️ How to Add Images

1. **Prepare your images**
   - Ensure images are 400×500px (or larger)
   - Compress to under 150KB each
   - Use JPG format for best compression

2. **Place in correct folder**
   - ✅ Copy images to: `public/assets/campus/`
   - ❌ NOT to: `src/assets/campus/`
   - Name them EXACTLY as specified above (case-sensitive)

3. **Restart dev server**
   - Stop: `Ctrl+C` in terminal
   - Run: `npm run dev`
   - Go to: `http://localhost:5173/`
   - Images will load automatically!

## 🎯 Component Reference

The images are referenced in `src/app/components/CampusGallery.tsx`:

```tsx
const campusCards: CampusCard[] = [
  {
    id: 1,
    image: '/assets/campus/building-1.jpg',
    title: 'Main Campus Building',
  },
  // ... more cards
];
```

## ✨ Visual Effects Applied

Each image card has:
- ✅ Glassmorphism effect (frosted glass 30px blur)
- ✅ Purple/pink glow borders (#9d4edd, #f472b6)
- ✅ Drop shadow glow that intensifies on hover
- ✅ Floating animation (continuous up/down motion)
- ✅ 3D tilt effect on hover (rotateX, rotateY)
- ✅ Scale animation (1.0 → 1.1 on hover)
- ✅ Smooth entrance animations with stagger
- ✅ Blurred background glow orbs
- ✅ Responsive design (hidden on mobile/tablet)
- ✅ 4 cards positioned around hero section

## 🔧 Troubleshooting

### Images not showing?
1. **Check folder path**
   - Images MUST be in `public/assets/campus/`
   - NOT in `src/assets/campus/`

2. **Check file names** (case-sensitive on Linux)
   - building-1.jpg
   - building-2.jpg
   - gate.jpg
   - building-3.jpg

3. **Restart dev server**
   ```bash
   # Stop current server: Ctrl+C
   npm run dev
   # Refresh browser: Ctrl+Shift+R
   ```

4. **Check browser console** (F12)
   - Look for 404 errors
   - Should see: `GET /assets/campus/building-1.jpg 200`

### Images look blurry?
- Ensure original images are high resolution
- Minimum 400×500px recommended
- Try JPG instead of PNG

### Performance issues?
- Compress images to under 150KB each
- Use JPG format (better compression)
- Images are optimized automatically

### Only 2 cards showing instead of 4?
- All 4 cards ARE there, scroll the page!
- Cards positioned at different heights
- Scroll to see all 4 floating cards

## 📸 Image Optimization Tips

### Using TinyPNG (Online - Easiest)
```
1. Go to tinypng.com
2. Drag your 4 images
3. Download compressed versions
4. Copy to public/assets/campus/
```

### Using ImageMagick (CLI)
```bash
convert building-1.jpg -quality 85 building-1-optimized.jpg
```

### Using ffmpeg (CLI)
```bash
ffmpeg -i building-1.jpg -q:v 8 building-1-optimized.jpg
```

## 🎨 Enhanced Effects in Latest Update

The CampusGallery component now includes:

- 🎆 **Enhanced Drop Shadows** - Glowing shadows on cards
- 🌟 **Brighter Glow Borders** - More visible purple/pink borders
- ✨ **Stronger Hover Effects** - More prominent on interaction
- 🎯 **Better Positioning** - All 4 cards spread better around hero
- 🚀 **Improved Animations** - Smoother floating and entrance effects
- 💎 **Stronger Glassmorphism** - More visible frosted glass effect

## ⚡ Performance

- Images load from public folder (fastest)
- No build-time processing needed
- Instant updates with hot reload
- Optimized for all devices

---

## ✅ Step-by-Step Setup

1. **Prepare your 4 campus photos**
   - Size: 400×500px
   - Format: JPG
   - Size: <150KB each

2. **Optimize images**
   - Use tinypng.com or similar
   - Compress to 80-120KB

3. **Place in correct folder**
   ```
   public/assets/campus/
   ├── building-1.jpg
   ├── building-2.jpg
   ├── gate.jpg
   └── building-3.jpg
   ```

4. **Restart dev server**
   ```bash
   npm run dev
   ```

5. **Enjoy!** 🎉
   - 4 floating glass cards
   - Purple/pink glow borders
   - 3D tilt on hover
   - Smooth animations
   - Campus showcase!

---

**Ready?** Add your images to `public/assets/campus/` and refresh! 🚀

