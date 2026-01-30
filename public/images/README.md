# Game Images Directory

This directory contains images for game assets used in The Forge Calculator.

## Directory Structure

```
public/images/
├── ores/          # Ore images (PNG format recommended)
│   ├── gargantuan.png
│   ├── heavenite.png
│   ├── heart-of-the-island.png
│   └── ... (one image per ore)
└── runes/         # Rune images (PNG format recommended)
    ├── blast-chip.png
    ├── briar-notch.png
    └── ... (one image per rune)
```

## Image Naming Convention

Images should be named using the normalized name format:
- Convert to lowercase
- Replace spaces with hyphens
- Remove special characters
- Use `.png` extension

Examples:
- "Gargantuan" → `gargantuan.png`
- "Heart of The Island" → `heart-of-the-island.png`
- "Blast Chip" → `blast-chip.png`

## Adding Images

1. **Ore Images**: Place ore images in `public/images/ores/`
   - Recommended size: 64x64px or 128x128px
   - Format: PNG with transparency (if available)

2. **Rune Images**: Place rune images in `public/images/runes/`
   - Recommended size: 48x48px or 64x64px
   - Format: PNG with transparency (if available)

## Current Status

Currently, the application uses placeholder images from a placeholder service. To use actual game images:

1. Download or extract game asset images
2. Name them according to the convention above
3. Place them in the appropriate directories
4. The application will automatically use them (no code changes needed)

## Image Sources

You can obtain game images from:
- Game asset extraction tools
- Official game resources (if available)
- Community resources
- Screenshots (cropped and processed)

## Fallback Behavior

If an image file is not found, the application will:
1. Try to load the image from the expected path
2. If that fails, use a placeholder image service
3. Display a fallback with the first two letters of the item name
