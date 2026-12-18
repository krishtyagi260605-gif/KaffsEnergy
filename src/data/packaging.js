// Switch between 'cardboard' (initial 350 GSM SBS box batch) and 'tin' (upcoming 88x60x16mm steel slider tin)
export const ACTIVE_PACKAGING = 'cardboard';

export const PACKAGING_FORMATS = [
  {
    id: 'cardboard',
    label: '350 GSM Pocket Box',
    dimensions: '80 × 60 × 17 mm',
    finish: '350 GSM SBS + 3D Spot UV',
    status: 'Now Shipping (Batch 001)',
    active: true,
    images: {
      'Cool Mint': '/brand/pack-cardboard-10-mint.png',
      'Coffee Clash': '/brand/pack-cardboard-10-coffee.png',
    },
  },
  {
    id: 'tin',
    label: 'Slide-Top Metal Tin',
    dimensions: '88 × 60 × 16 mm',
    finish: 'Matte Steel + 3D Emboss',
    status: 'Next Batch Upgrade',
    active: false,
    images: {
      'Cool Mint': '/brand/pack-tin-10-mint.png',
      'Coffee Clash': '/brand/pack-tin-10-coffee.png',
    },
  },
];

export const PACK_10_MRP = 469;
export const SALE_DISCOUNT_PERCENT = 20;
export const PACK_10_SALE_PRICE = 375; // Flat 20% OFF Christmas Sale (₹469 - ₹94)
export const PACK_10_STRIPS = 10;
