export const PROPERTY_TYPES = ["Apartment", "House", "Villa", "Studio"] as const;

export const MIN_PRICE_OPTIONS = [
  { label: "Any", value: null },
  { label: "₹10 L", value: 1000000 },
  { label: "₹50 L", value: 5000000 },
  { label: "₹1 Cr", value: 10000000 },
  { label: "₹2 Cr", value: 20000000 },
];

export const MAX_PRICE_OPTIONS = [
  { label: "Any", value: null },
  { label: "₹50 L", value: 5000000 },
  { label: "₹1 Cr", value: 10000000 },
  { label: "₹2 Cr", value: 20000000 },
  { label: "₹5 Cr", value: 50000000 },
];
