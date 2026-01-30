// Image utility functions for game assets

/**
 * Get the image path for an ore
 * Images should be placed in public/images/ores/{oreName}.png
 * Falls back to a placeholder if image doesn't exist
 */
export function getOreImage(oreName: string): string {
  // Normalize ore name for file system (remove spaces, special chars)
  const normalizedName = oreName
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
  
  return `/images/ores/${normalizedName}.png`;
}

/**
 * Get the image path for a rune
 * Images should be placed in public/images/runes/{runeName}.png
 */
export function getRuneImage(runeName: string): string {
  const normalizedName = runeName
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
  
  return `/images/runes/${normalizedName}.png`;
}

/**
 * Get a placeholder image as SVG data URI (works offline, no external service needed)
 * This can be replaced with actual game images later
 */
export function getPlaceholderImage(width: number = 64, height: number = 64, text: string = ""): string {
  // Create an SVG placeholder as data URI - works offline and doesn't require external services
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#4B5563"/>
      <text 
        x="50%" 
        y="50%" 
        font-family="Arial, sans-serif" 
        font-size="${Math.max(12, width / 4)}" 
        fill="#FFFFFF" 
        text-anchor="middle" 
        dominant-baseline="middle"
        font-weight="bold"
      >${text || "?"}</text>
    </svg>
  `.trim().replace(/\s+/g, ' ');
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/**
 * Get ore image with fallback to placeholder
 * Tries actual image path first, components handle fallback via onError
 */
export function getOreImageWithFallback(oreName: string): string {
  // Try actual image path first - if image exists, it will load
  // Components handle fallback via onError handler to SVG placeholder
  return getOreImage(oreName);
}

/**
 * Get rune image with fallback to placeholder
 * Tries actual image path first, components handle fallback via onError
 */
export function getRuneImageWithFallback(runeName: string): string {
  // Try actual image path first - if image exists, it will load
  // Components handle fallback via onError handler to SVG placeholder
  return getRuneImage(runeName);
}

/**
 * Get placeholder for ore (used in onError handlers)
 */
export function getOrePlaceholder(oreName: string): string {
  return getPlaceholderImage(64, 64, oreName.substring(0, 2).toUpperCase());
}

/**
 * Get placeholder for rune (used in onError handlers)
 */
export function getRunePlaceholder(runeName: string): string {
  return getPlaceholderImage(48, 48, runeName.substring(0, 2).toUpperCase());
}
