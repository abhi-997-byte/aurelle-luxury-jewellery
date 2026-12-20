import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatINR,
  filterPieces,
  toggleWishlistId,
  addItemToBag,
  updateBagQuantity,
  calculateBagSubtotal,
  calculateBagCount,
  calculateOrderSummary,
  validateCheckoutDetails,
  generateOrderReference,
  validateNewsletterEmail,
  type JewelleryPiece,
} from './catalog';
import { JEWELLERY_PIECES, buildPieceGallery } from '../data/jewellery';

const SAMPLE_PIECES: JewelleryPiece[] = [
  {
    id: 'celestia-ring',
    name: 'Celestia Diamond Ring',
    category: 'diamond-edit',
    categoryLabel: 'The Diamond Edit',
    line: 'The Iconic Collection',
    priceInr: 124900,
    summary: 'Oval solitaire with pavé gallery',
    description: 'Masterpiece diamond ring.',
    metal: '950 Platinum & 18k Champagne Gold',
    stone: '1.82ct Oval Diamond, VVS1',
    craftNote: '42 hours hand-set',
    sizes: ['10', '12', '14'],
    imageAlt: 'Celestia ring',
  },
  {
    id: 'solis-medallion',
    name: 'Solis Gold Medallion',
    category: 'golden-heirlooms',
    categoryLabel: 'Golden Heirlooms',
    line: 'Fine Jewellery',
    priceInr: 68500,
    summary: 'Sculpted sunburst pendant',
    description: 'Layered chain necklace.',
    metal: '18k Champagne Gold',
    stone: 'Hand-engraved gold',
    craftNote: 'Satin brushed finish',
    sizes: ['16 in', '18 in'],
    imageAlt: 'Solis medallion',
  },
  {
    id: 'lumiere-drops',
    name: 'Lumière Pearl Drops',
    category: 'art-of-earrings',
    categoryLabel: 'The Art of Earrings',
    line: 'High Jewellery',
    priceInr: 94000,
    summary: 'South Sea pearl and diamond earrings',
    description: 'Art Deco drops.',
    metal: '18k Champagne Gold',
    stone: 'Golden South Sea Pearl',
    craftNote: 'Matched pair',
    sizes: ['One Size'],
    imageAlt: 'Lumiere drops',
  },
];

test('formatINR formats Indian lakh grouping cleanly', () => {
  assert.equal(formatINR(124900), '₹1,24,900');
  assert.equal(formatINR(68500), '₹68,500');
  assert.equal(formatINR(0), '₹0');
});

test('filterPieces narrows by search text, category, and line', () => {
  assert.equal(filterPieces(SAMPLE_PIECES, 'celestia').length, 1);
  assert.equal(filterPieces(SAMPLE_PIECES, 'pearl').length, 1);
  assert.equal(filterPieces(SAMPLE_PIECES, '', 'golden-heirlooms')[0].id, 'solis-medallion');
  assert.equal(filterPieces(SAMPLE_PIECES, '', 'all', 'High Jewellery')[0].id, 'lumiere-drops');
  assert.equal(filterPieces(SAMPLE_PIECES, 'sapphire').length, 0);
});

test('toggleWishlistId adds and removes cleanly without mutating', () => {
  const initial: string[] = ['celestia-ring'];
  const added = toggleWishlistId(initial, 'solis-medallion');
  assert.deepEqual(added, ['celestia-ring', 'solis-medallion']);
  assert.deepEqual(initial, ['celestia-ring']);

  const removed = toggleWishlistId(added, 'celestia-ring');
  assert.deepEqual(removed, ['solis-medallion']);
});

test('bag operations compute quantities and INR subtotal accurately', () => {
  let bag = addItemToBag([], 'celestia-ring', '12');
  bag = addItemToBag(bag, 'celestia-ring', '12');
  bag = addItemToBag(bag, 'solis-medallion', '18 in');

  assert.equal(calculateBagCount(bag), 3);
  assert.equal(calculateBagSubtotal(bag, SAMPLE_PIECES), 124900 * 2 + 68500);

  bag = updateBagQuantity(bag, 'celestia-ring', '12', -1);
  assert.equal(calculateBagCount(bag), 2);

  bag = updateBagQuantity(bag, 'solis-medallion', '18 in', -1);
  assert.equal(bag.length, 1);
  assert.equal(bag[0].pieceId, 'celestia-ring');
});

test('calculateOrderSummary applies 3% jewellery GST and complimentary insured shipping', () => {
  const summary = calculateOrderSummary(100000);
  assert.equal(summary.subtotalInr, 100000);
  assert.equal(summary.gstInr, 3000);
  assert.equal(summary.shippingInr, 0);
  assert.equal(summary.totalInr, 103000);
});

test('validateCheckoutDetails catches invalid inputs and approves complete orders', () => {
  const bad = validateCheckoutDetails({
    fullName: 'A',
    email: 'invalid',
    phone: '123',
    address: 'short',
    city: '',
    pincode: '4000',
    giftNote: '',
    paymentMethod: 'upi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.address);
  assert.ok(bad.errors.city);
  assert.ok(bad.errors.pincode);

  const ok = validateCheckoutDetails({
    fullName: 'Ananya Mehta',
    email: 'ananya@example.com',
    phone: '+91 98201 12345',
    address: '14 Altamount Road, Cumballa Hill',
    city: 'Mumbai',
    pincode: '400026',
    giftNote: 'For our anniversary',
    paymentMethod: 'card',
  });
  assert.equal(ok.valid, true);
  assert.equal(Object.keys(ok.errors).length, 0);
  assert.equal(generateOrderReference(1234), 'AUR-2026-2234');
});

test('validateNewsletterEmail catches empty and malformed inputs', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('collector@aurelle.example').valid, true);
});

test('every jewellery piece exposes exactly 5 ordered gallery plates with distinct hero showcase imagery across products', () => {
  assert.ok(JEWELLERY_PIECES.length >= 8);
  const expectedKinds = [
    'royal-hero',
    'front-elevation',
    'macro-craft',
    'fine-detail',
    'treasure-box',
  ];
  const expectedIndices = ['01', '02', '03', '04', '05'];

  // Every piece must display its own distinct primary Royal Hero Showcase image
  const royalHeroes = JEWELLERY_PIECES.map((piece) => piece.royalImage ?? piece.image);
  assert.equal(
    new Set(royalHeroes).size,
    JEWELLERY_PIECES.length,
    'Every jewellery product must have a unique primary Royal Hero image'
  );

  // Every piece must have a unique ornament name
  assert.equal(
    new Set(JEWELLERY_PIECES.map((piece) => piece.name)).size,
    JEWELLERY_PIECES.length,
    'Every jewellery product must have a distinct name'
  );

  // Every collection line must contain multiple distinct pieces
  for (const line of ['Fine Jewellery', 'High Jewellery', 'The Iconic Collection'] as const) {
    assert.ok(
      JEWELLERY_PIECES.filter((p) => p.line === line).length >= 2,
      `${line} must feature multiple diverse pieces`
    );
  }

  for (const piece of JEWELLERY_PIECES) {
    const plates = buildPieceGallery(piece);
    assert.equal(plates.length, 5, `${piece.id} must have exactly 5 plates`);
    assert.deepEqual(
      plates.map((p) => p.index),
      expectedIndices,
      `${piece.id} indices must run 01 to 05`
    );
    assert.deepEqual(
      plates.map((p) => p.kind),
      expectedKinds,
      `${piece.id} must expose the 5 approved gallery plate kinds`
    );
    for (const plate of plates) {
      assert.ok(plate.src.startsWith('/src/assets/images/'), `${plate.id} must use an editorial asset`);
      assert.ok(plate.title.length > 0 && plate.caption.length > 0 && plate.alt.length > 0);
    }
  }
});
