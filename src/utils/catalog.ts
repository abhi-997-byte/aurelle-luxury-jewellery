export type CategoryId =
  | 'diamond-edit'
  | 'golden-heirlooms'
  | 'art-of-earrings'
  | 'eternal-bracelets';

export type PieceCollectionLine = 'Fine Jewellery' | 'High Jewellery' | 'The Iconic Collection';

export type GalleryPlateKind =
  | 'royal-hero'
  | 'front-elevation'
  | 'macro-craft'
  | 'fine-detail'
  | 'treasure-box';

export type WearingStudyType = 'ring' | 'necklace' | 'earrings' | 'bracelet';

export interface GalleryPlate {
  id: string;
  index: string;
  title: string;
  caption: string;
  kind: GalleryPlateKind;
  src: string;
  alt: string;
  focalPoint?: string;
  zoomScale?: number;
  specLine?: string;
  wearingType?: WearingStudyType;
}

export interface JewelleryPiece {
  id: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  line: PieceCollectionLine;
  priceInr: number;
  summary: string;
  description: string;
  metal: string;
  stone: string;
  craftNote: string;
  sizes: string[];
  image?: string;
  royalImage?: string;
  macroImage?: string;
  detailImage?: string;
  chestImage?: string;
  royalFocalPoint?: string;
  royalZoomScale?: number;
  frontFocalPoint?: string;
  frontZoomScale?: number;
  macroFocalPoint?: string;
  macroZoomScale?: number;
  detailFocalPoint?: string;
  detailZoomScale?: number;
  imageAlt: string;
  artworkVariant?: 'bracelet-plate';
  featured?: boolean;
  wearingType?: WearingStudyType;
  heritageDimension?: string;
  claspOrDetailNote?: string;
}

export interface BagItem {
  pieceId: string;
  size: string;
  quantity: number;
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking';

export interface CheckoutDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  giftNote: string;
  paymentMethod: PaymentMethod;
}

export interface OrderRecord {
  orderRef: string;
  createdAtIso: string;
  items: Array<{
    pieceId: string;
    name: string;
    size: string;
    quantity: number;
    unitPriceInr: number;
    image?: string;
  }>;
  customerName: string;
  email: string;
  phone: string;
  addressLine: string;
  paymentMethod: PaymentMethod;
  giftNote?: string;
  subtotalInr: number;
  gstInr: number;
  shippingInr: number;
  totalInr: number;
}

export interface CollectionMeta {
  id: CategoryId;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt: string;
  artworkVariant?: 'bracelet-plate';
}

export function formatINR(amount: number): string {
  const safeAmount = Math.max(0, Math.round(amount));
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safeAmount);
}

export function filterPieces(
  pieces: JewelleryPiece[],
  query: string,
  category?: CategoryId | 'all',
  line?: PieceCollectionLine | 'all'
): JewelleryPiece[] {
  const normalized = query.trim().toLowerCase();

  return pieces.filter((piece) => {
    if (category && category !== 'all' && piece.category !== category) {
      return false;
    }
    if (line && line !== 'all' && piece.line !== line) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = [
      piece.name,
      piece.categoryLabel,
      piece.line,
      piece.metal,
      piece.stone,
      piece.summary,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function toggleWishlistId(current: string[], pieceId: string): string[] {
  if (current.includes(pieceId)) {
    return current.filter((id) => id !== pieceId);
  }
  return [...current, pieceId];
}

export function addItemToBag(
  current: BagItem[],
  pieceId: string,
  size: string
): BagItem[] {
  const existingIndex = current.findIndex(
    (item) => item.pieceId === pieceId && item.size === size
  );
  if (existingIndex >= 0) {
    return current.map((item, idx) =>
      idx === existingIndex ? { ...item, quantity: Math.min(item.quantity + 1, 10) } : item
    );
  }
  return [...current, { pieceId, size, quantity: 1 }];
}

export function updateBagQuantity(
  current: BagItem[],
  pieceId: string,
  size: string,
  delta: number
): BagItem[] {
  return current
    .map((item) => {
      if (item.pieceId === pieceId && item.size === size) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    })
    .filter((item) => item.quantity > 0);
}

export function calculateBagSubtotal(
  bag: BagItem[],
  pieces: JewelleryPiece[]
): number {
  const priceMap = new Map(pieces.map((p) => [p.id, p.priceInr]));
  return bag.reduce((total, item) => {
    const unitPrice = priceMap.get(item.pieceId) ?? 0;
    return total + unitPrice * item.quantity;
  }, 0);
}

export function calculateBagCount(bag: BagItem[]): number {
  return bag.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateOrderSummary(subtotalInr: number): {
  subtotalInr: number;
  gstInr: number;
  shippingInr: number;
  totalInr: number;
} {
  const safeSubtotal = Math.max(0, Math.round(subtotalInr));
  // Standard 3% GST on fine gold & diamond jewellery in India; insured courier complimentary
  const gstInr = Math.round(safeSubtotal * 0.03);
  const shippingInr = 0;
  return {
    subtotalInr: safeSubtotal,
    gstInr,
    shippingInr,
    totalInr: safeSubtotal + gstInr + shippingInr,
  };
}

export function validateCheckoutDetails(details: CheckoutDetails): {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutDetails, string>>;
} {
  const errors: Partial<Record<keyof CheckoutDetails, string>> = {};

  if (details.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the recipient’s full name.';
  }
  const emailCheck = validateNewsletterEmail(details.email);
  if (!emailCheck.valid) {
    errors.email = 'Please enter a valid email for your receipt.';
  }
  const digits = details.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }
  if (details.address.trim().length < 8) {
    errors.address = 'Please provide a complete street address.';
  }
  if (details.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }
  const pinDigits = details.pincode.replace(/\D/g, '');
  if (pinDigits.length !== 6) {
    errors.pincode = 'Please enter a valid 6-digit PIN code.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateOrderReference(seed?: number): string {
  const num =
    typeof seed === 'number'
      ? Math.abs(Math.floor(seed)) % 9000 + 1000
      : Math.floor(1000 + Math.random() * 9000);
  return `AUR-2026-${num}`;
}

export function validateNewsletterEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!pattern.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}
