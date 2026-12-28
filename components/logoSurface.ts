// Sample only loaded artwork. Reuse the result across the folder, search and cards.
const surfaces = new Map<string, string>();
const darkTile = '#191a1e';
const linear = Array.from({length:256}, (_, i) => {
  const v = i / 255;
  return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
});

function sample(image: HTMLImageElement | SVGImageElement) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 48;
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  if (!ctx) return '';
  ctx.drawImage(image, 0, 0, 48, 48);
  const pixels = ctx.getImageData(0, 0, 48, 48).data;
  let coverage = 0, pale = 0, dark = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    const weight = pixels[i + 3] / 255;
    if (weight < .04) continue;
    const l = .2126 * linear[pixels[i]] + .7152 * linear[pixels[i+1]] + .0722 * linear[pixels[i+2]];
    coverage += weight;
    // Pixels with less than 3:1 contrast against the light or charcoal surface.
    if (l > .30) pale += weight;
    if (l < .132) dark += weight;
  }
  // Preserve solid tiles and multicolour artwork with its own contrast.
  if (coverage > 48 * 48 * .8) return '';
  if (pale > coverage * .75) return darkTile;
  if (dark > coverage * .75) return '#fafaf8';
  return '';
}

export function onLogoLoad({currentTarget}: {currentTarget: HTMLImageElement}) {
  applyLogoSurface(currentTarget);
}

export function applyLogoSurface(image: HTMLImageElement | SVGImageElement) {
  const svg = image instanceof SVGImageElement;
  const url = svg ? image.href.baseVal : image.currentSrc || image.src;
  if (!url) return;
  const key = new URL(url, document.baseURI).href;
  let color = surfaces.get(key);
  if (color === undefined) {
    try {
      color = sample(image);
      surfaces.set(key, color);
    } catch {
      // Cross-origin images can be displayed even when canvas reads are blocked.
      color = '#82858c';
    }
  }
  if (svg) image.previousElementSibling?.setAttribute('fill', color || 'none');
  else {
    image.style.backgroundColor = color;
    image.toggleAttribute('data-dark-tile', color === darkTile);
  }
}
