import React, { useState, useEffect, useMemo } from "react";

type Category = "All" | "New Arrivals" | "Women" | "Men" | "Accessories" | "Sale";
type PriceFilter = "all" | "under100" | "100to300" | "300to600" | "over600";
type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "reviews"
  | "newest";

interface Product {
  id: number;
  name: string;
  category: Exclude<Category, "All" | "New Arrivals" | "Sale">;
  price: number;
  originalPrice?: number;
  badge?: "New" | "Hot" | "Bestseller";
  rating: number;
  reviews: number;
  viewers: number;
  image: string;
  colors: string[];
  isShoe?: boolean;
  isNewArrival?: boolean;
}

interface CartItem {
  product: Product;
  color: string;
  size: string;
  quantity: number;
}

const ANNOUNCEMENTS = [
  "💳 Use code STARZ20 at checkout for 20% off your order",
  "🚚 Free UK shipping on orders over £75 — shop today",
  "⚡ Flash Sale live: up to 40% off selected styles",
  "🔥 New weekly drops across Women, Men & Accessories",
];

const PROMO_CODES: Record<string, number> = {
  STARZ20: 0.2,
  SALE15: 0.15,
  WELCOME10: 0.1,
};

const SEED_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Premium Cotton Shirts",
    category: "Women",
    price: 89,
    badge: "New",
    rating: 4.9,
    reviews: 1205,
    viewers: 18,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#1E293B", "#CBD5E1"],
    isNewArrival: true,
  },
  {
    id: 2,
    name: "Luxury Leather Bag",
    category: "Accessories",
    price: 249,
    badge: "New",
    rating: 4.8,
    reviews: 89,
    viewers: 12,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827", "#D97706"],
    isNewArrival: true,
  },
  {
    id: 3,
    name: "Designer Handbag",
    category: "Accessories",
    price: 349,
    originalPrice: 489,
    rating: 4.9,
    reviews: 567,
    viewers: 27,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#991B1B", "#E5E7EB"],
    isNewArrival: true,
  },
  {
    id: 4,
    name: "Classic Leather Jacket",
    category: "Women",
    price: 399,
    badge: "Hot",
    rating: 4.9,
    reviews: 3421,
    viewers: 34,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#451A03"],
    isNewArrival: true,
  },
  {
    id: 5,
    name: "Elegant Watch",
    category: "Accessories",
    price: 599,
    rating: 4.7,
    reviews: 78,
    viewers: 9,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    colors: ["#E2E8F0", "#D97706", "#0F172A"],
    isNewArrival: true,
  },
  {
    id: 6,
    name: "Crossbody Bag",
    category: "Accessories",
    price: 179,
    originalPrice: 251,
    rating: 4.8,
    reviews: 2103,
    viewers: 22,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    colors: ["#0F172A", "#B45309", "#F3F4F6"],
    isNewArrival: true,
  },
  {
    id: 7,
    name: "Black Dress Shirt",
    category: "Men",
    price: 119,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 12450,
    viewers: 41,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#374151"],
    isNewArrival: true,
  },
  {
    id: 8,
    name: "Air Jordan 1",
    category: "Accessories",
    price: 229,
    originalPrice: 321,
    badge: "New",
    rating: 4.9,
    reviews: 1205,
    viewers: 29,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    colors: ["#DC2626", "#111827", "#FFFFFF"],
    isShoe: true,
    isNewArrival: true,
  },
  {
    id: 9,
    name: "Luxury Heels",
    category: "Women",
    price: 329,
    originalPrice: 461,
    rating: 4.8,
    reviews: 445,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#F5F5F4", "#9F1239"],
    isShoe: true,
  },
  {
    id: 10,
    name: "Green Bomber Jacket",
    category: "Men",
    price: 229,
    originalPrice: 321,
    rating: 4.7,
    reviews: 234,
    viewers: 11,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#14532D", "#111827"],
  },
  {
    id: 11,
    name: "Gold Chronograph Watch",
    category: "Accessories",
    price: 1599,
    badge: "Hot",
    rating: 4.9,
    reviews: 891,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    colors: ["#D97706", "#1E293B"],
  },
  {
    id: 12,
    name: "Evening Silk Dress",
    category: "Women",
    price: 349,
    originalPrice: 489,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 3421,
    viewers: 25,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#7F1D1D", "#FDE68A"],
  },
{
    id: 13,
    name: "Tailored Trench Coat",
    category: "Women",
    price: 219,
    originalPrice: 299,
    rating: 4.9,
    reviews: 642,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#D6C7B2", "#111827", "#78350F"],
    isNewArrival: true,
  },
  {
    id: 14,
    name: "Structured Wool Blazer",
    category: "Women",
    price: 189,
    badge: "New",
    rating: 4.8,
    reviews: 318,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#E5E7EB", "#4B5563"],
    isNewArrival: true,
  },
  {
    id: 15,
    name: "Suede Ankle Boots",
    category: "Women",
    price: 249,
    originalPrice: 319,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 980,
    viewers: 23,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827"],
    isShoe: true,
  },
  {
    id: 16,
    name: "Relaxed Linen Overshirt",
    category: "Men",
    price: 109,
    badge: "New",
    rating: 4.8,
    reviews: 412,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#475569", "#1E293B"],
    isNewArrival: true,
  },
  {
    id: 17,
    name: "Merino Crewneck Sweater",
    category: "Men",
    price: 139,
    originalPrice: 179,
    rating: 4.9,
    reviews: 756,
    viewers: 21,
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80",
    colors: ["#1E293B", "#991B1B", "#D1D5DB"],
  },
  {
    id: 18,
    name: "Tailored Pleated Trousers",
    category: "Men",
    price: 149,
    badge: "Hot",
    rating: 4.8,
    reviews: 529,
    viewers: 17,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#374151", "#9CA3AF"],
  },
  {
    id: 19,
    name: "Chronograph Steel Watch",
    category: "Accessories",
    price: 279,
    badge: "New",
    rating: 4.9,
    reviews: 615,
    viewers: 20,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    colors: ["#E2E8F0", "#111827"],
    isNewArrival: true,
  },
  {
    id: 20,
    name: "Leather Crossbody Messenger",
    category: "Accessories",
    price: 199,
    originalPrice: 259,
    rating: 4.8,
    reviews: 488,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
  },
  {
    id: 21,
    name: "Polarized Aviator Sunglasses",
    category: "Accessories",
    price: 95,
    badge: "Bestseller",
    rating: 4.7,
    reviews: 834,
    viewers: 13,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#D97706"],
  },
{
    id: 22,
    name: "Satin Slip Midi Skirt",
    category: "Women",
    price: 129,
    badge: "New",
    rating: 4.8,
    reviews: 476,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
    colors: ["#FDE68A", "#111827", "#9F1239"],
    isNewArrival: true,
  },
  {
    id: 23,
    name: "Cropped Boucle Jacket",
    category: "Women",
    price: 239,
    originalPrice: 299,
    rating: 4.9,
    reviews: 590,
    viewers: 22,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#111827"],
  },
  {
    id: 24,
    name: "Pointed Leather Slingbacks",
    category: "Women",
    price: 215,
    badge: "Bestseller",
    rating: 4.8,
    reviews: 712,
    viewers: 18,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
    isShoe: true,
  },
  {
    id: 25,
    name: "Heavyweight Hoodie",
    category: "Men",
    price: 135,
    badge: "New",
    rating: 4.9,
    reviews: 1084,
    viewers: 26,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    colors: ["#1E293B", "#E5E7EB", "#14532D"],
    isNewArrival: true,
  },
  {
    id: 26,
    name: "Relaxed Oxford Shirt",
    category: "Men",
    price: 99,
    originalPrice: 129,
    rating: 4.7,
    reviews: 389,
    viewers: 12,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#60A5FA", "#111827"],
  },
  {
    id: 27,
    name: "Leather Court Sneakers",
    category: "Men",
    price: 189,
    badge: "Hot",
    rating: 4.9,
    reviews: 943,
    viewers: 28,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    colors: ["#FFFFFF", "#111827", "#DC2626"],
    isShoe: true,
  },
  {
    id: 28,
    name: "Reversible Leather Belt",
    category: "Accessories",
    price: 89,
    badge: "Bestseller",
    rating: 4.8,
    reviews: 534,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
  },
  {
    id: 29,
    name: "Structured Weekender Tote",
    category: "Accessories",
    price: 289,
    originalPrice: 359,
    rating: 4.9,
    reviews: 421,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#B45309"],
  },
  {
    id: 30,
    name: "Minimalist Signet Ring",
    category: "Accessories",
    price: 79,
    badge: "New",
    rating: 4.7,
    reviews: 267,
    viewers: 11,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    colors: ["#E2E8F0", "#D97706"],
    isNewArrival: true,
  },
{
    id: 31,
    name: "Pleated Silk Midi Dress",
    category: "Women",
    price: 279,
    originalPrice: 349,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 814,
    viewers: 21,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#9F1239", "#FDE68A"],
  },
  {
    id: 32,
    name: "Cashmere Wrap Cardigan",
    category: "Women",
    price: 229,
    badge: "New",
    rating: 4.8,
    reviews: 463,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80",
    colors: ["#E5E7EB", "#78350F", "#111827"],
    isNewArrival: true,
  },
  {
    id: 33,
    name: "High-Waist Wide Trousers",
    category: "Women",
    price: 159,
    originalPrice: 199,
    rating: 4.8,
    reviews: 529,
    viewers: 18,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#4B5563"],
  },
  {
    id: 34,
    name: "Belted Wool Overcoat",
    category: "Women",
    price: 389,
    badge: "Hot",
    rating: 4.9,
    reviews: 912,
    viewers: 27,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827", "#D6C7B2"],
  },
  {
    id: 35,
    name: "Ribbed Knit Turtleneck",
    category: "Women",
    price: 99,
    badge: "New",
    rating: 4.7,
    reviews: 340,
    viewers: 12,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#F8FAFC", "#991B1B"],
    isNewArrival: true,
  },
  {
    id: 36,
    name: "Strappy Satin Heels",
    category: "Women",
    price: 269,
    originalPrice: 329,
    rating: 4.8,
    reviews: 618,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#D97706"],
    isShoe: true,
  },
  {
    id: 37,
    name: "Double-Breasted Linen Blazer",
    category: "Women",
    price: 219,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 745,
    viewers: 22,
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#1E293B"],
  },
  {
    id: 38,
    name: "Moto Biker Leather Jacket",
    category: "Women",
    price: 429,
    originalPrice: 549,
    badge: "Hot",
    rating: 4.9,
    reviews: 1120,
    viewers: 31,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#451A03"],
  },
  {
    id: 39,
    name: "Bias-Cut Silk Camisole",
    category: "Women",
    price: 89,
    badge: "New",
    rating: 4.7,
    reviews: 288,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
    colors: ["#FDE68A", "#111827", "#CBD5E1"],
    isNewArrival: true,
  },
  {
    id: 40,
    name: "Tailored Culotte Jumpsuit",
    category: "Women",
    price: 245,
    rating: 4.8,
    reviews: 405,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    colors: ["#1E293B", "#111827"],
  },
  {
    id: 41,
    name: "Chunky Loafers",
    category: "Women",
    price: 199,
    originalPrice: 249,
    badge: "Bestseller",
    rating: 4.8,
    reviews: 867,
    viewers: 20,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
    isShoe: true,
  },
  {
    id: 42,
    name: "Merino Crewneck Pullover",
    category: "Women",
    price: 149,
    badge: "New",
    rating: 4.8,
    reviews: 392,
    viewers: 13,
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80",
    colors: ["#9F1239", "#111827", "#F3F4F6"],
    isNewArrival: true,
  },
  {
    id: 43,
    name: "Velvet Evening Gown",
    category: "Women",
    price: 359,
    originalPrice: 449,
    rating: 4.9,
    reviews: 504,
    viewers: 17,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    colors: ["#7F1D1D", "#111827"],
  },
  {
    id: 44,
    name: "Cropped Utility Jacket",
    category: "Women",
    price: 179,
    badge: "Hot",
    rating: 4.7,
    reviews: 319,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#14532D", "#D6C7B2"],
  },
  {
    id: 45,
    name: "Poplin Button-Down Shirt",
    category: "Women",
    price: 95,
    rating: 4.8,
    reviews: 612,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#93C5FD"],
  },
  {
    id: 46,
    name: "Pleated Midi Skirt",
    category: "Women",
    price: 139,
    originalPrice: 179,
    rating: 4.8,
    reviews: 448,
    viewers: 12,
    image:
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#D97706"],
  },
  {
    id: 47,
    name: "Pointed Kitten Heels",
    category: "Women",
    price: 189,
    badge: "New",
    rating: 4.7,
    reviews: 276,
    viewers: 11,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#F5F5F4"],
    isShoe: true,
    isNewArrival: true,
  },
  {
    id: 48,
    name: "Relaxed Wool Trousers",
    category: "Women",
    price: 169,
    rating: 4.8,
    reviews: 387,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#374151", "#111827"],
  },
  {
    id: 49,
    name: "Boucle Collarless Coat",
    category: "Women",
    price: 319,
    originalPrice: 399,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 690,
    viewers: 23,
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#111827"],
  },
  {
    id: 50,
    name: "Soft Cashmere Hoodie",
    category: "Women",
    price: 215,
    rating: 4.8,
    reviews: 419,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    colors: ["#E5E7EB", "#1E293B"],
  },
  {
    id: 51,
    name: "Satin Wrap Midi Dress",
    category: "Women",
    price: 195,
    originalPrice: 245,
    rating: 4.7,
    reviews: 334,
    viewers: 13,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    colors: ["#9F1239", "#111827"],
  },
  {
    id: 52,
    name: "Belted Trench Jacket",
    category: "Women",
    price: 259,
    badge: "New",
    rating: 4.9,
    reviews: 512,
    viewers: 18,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#D6C7B2", "#111827"],
    isNewArrival: true,
  },
  {
    id: 53,
    name: "Leather Ankle Boots",
    category: "Women",
    price: 279,
    originalPrice: 349,
    rating: 4.8,
    reviews: 641,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
    isShoe: true,
  },
  {
    id: 54,
    name: "Tailored Silk Shirt",
    category: "Women",
    price: 149,
    badge: "Hot",
    rating: 4.8,
    reviews: 478,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#111827"],
  },
  {
    id: 55,
    name: "Fitted Suede Jacket",
    category: "Women",
    price: 369,
    rating: 4.9,
    reviews: 553,
    viewers: 20,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827"],
  },
  {
    id: 56,
    name: "Wide-Leg Satin Trousers",
    category: "Women",
    price: 175,
    originalPrice: 219,
    rating: 4.7,
    reviews: 298,
    viewers: 11,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#FDE68A"],
  },
  {
    id: 57,
    name: "Knit Polo Top",
    category: "Women",
    price: 109,
    badge: "Bestseller",
    rating: 4.8,
    reviews: 432,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80",
    colors: ["#1E293B", "#F8FAFC"],
  },
{
    id: 58,
    name: "Selvedge Denim Jacket",
    category: "Men",
    price: 199,
    originalPrice: 249,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 874,
    viewers: 24,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#1E293B", "#111827"],
  },
  {
    id: 59,
    name: "Crisp White Dress Shirt",
    category: "Men",
    price: 115,
    badge: "New",
    rating: 4.8,
    reviews: 623,
    viewers: 17,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#111827"],
    isNewArrival: true,
  },
  {
    id: 60,
    name: "Slim Chino Trousers",
    category: "Men",
    price: 129,
    originalPrice: 159,
    rating: 4.8,
    reviews: 719,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827", "#4B5563"],
  },
  {
    id: 61,
    name: "Cashmere Turtleneck Sweater",
    category: "Men",
    price: 239,
    badge: "Hot",
    rating: 4.9,
    reviews: 548,
    viewers: 21,
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#374151"],
  },
  {
    id: 62,
    name: "Loopback Cotton Hoodie",
    category: "Men",
    price: 145,
    badge: "New",
    rating: 4.8,
    reviews: 802,
    viewers: 23,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#9CA3AF", "#1E293B"],
    isNewArrival: true,
  },
  {
    id: 63,
    name: "Suede Runner Sneakers",
    category: "Men",
    price: 209,
    originalPrice: 259,
    rating: 4.8,
    reviews: 691,
    viewers: 20,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    colors: ["#1E293B", "#78350F", "#FFFFFF"],
    isShoe: true,
  },
  {
    id: 64,
    name: "Brushed Flannel Overshirt",
    category: "Men",
    price: 119,
    rating: 4.7,
    reviews: 384,
    viewers: 12,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#991B1B", "#1E293B"],
  },
  {
    id: 65,
    name: "Wool Tailored Overcoat",
    category: "Men",
    price: 419,
    originalPrice: 529,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 956,
    viewers: 29,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#4B5563"],
  },
  {
    id: 66,
    name: "Pima Cotton Crew Tee",
    category: "Men",
    price: 75,
    badge: "New",
    rating: 4.7,
    reviews: 510,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#111827", "#64748B"],
    isNewArrival: true,
  },
  {
    id: 67,
    name: "Cargo Drawstring Trousers",
    category: "Men",
    price: 155,
    rating: 4.8,
    reviews: 447,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#14532D", "#111827"],
  },
  {
    id: 68,
    name: "Leather Bomber Jacket",
    category: "Men",
    price: 459,
    originalPrice: 579,
    badge: "Hot",
    rating: 4.9,
    reviews: 1034,
    viewers: 32,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
  },
  {
    id: 69,
    name: "Waffle Knit Cardigan",
    category: "Men",
    price: 149,
    rating: 4.7,
    reviews: 312,
    viewers: 11,
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80",
    colors: ["#D1D5DB", "#1E293B"],
  },
  {
    id: 70,
    name: "Low-Top Court Trainers",
    category: "Men",
    price: 179,
    badge: "New",
    rating: 4.8,
    reviews: 589,
    viewers: 18,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    colors: ["#FFFFFF", "#111827"],
    isShoe: true,
    isNewArrival: true,
  },
  {
    id: 71,
    name: "Linen Camp Collar Shirt",
    category: "Men",
    price: 105,
    originalPrice: 135,
    rating: 4.8,
    reviews: 428,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#B45309"],
  },
  {
    id: 72,
    name: "Pleated Dress Slacks",
    category: "Men",
    price: 165,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 673,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#1E293B"],
  },
  {
    id: 73,
    name: "Zip-Up Fleece Hoodie",
    category: "Men",
    price: 139,
    rating: 4.7,
    reviews: 365,
    viewers: 13,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    colors: ["#374151", "#111827"],
  },
  {
    id: 74,
    name: "Quilted Field Jacket",
    category: "Men",
    price: 229,
    originalPrice: 289,
    rating: 4.8,
    reviews: 502,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#14532D", "#1E293B"],
  },
  {
    id: 75,
    name: "Poplin Striped Shirt",
    category: "Men",
    price: 112,
    badge: "New",
    rating: 4.8,
    reviews: 294,
    viewers: 12,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    colors: ["#93C5FD", "#F8FAFC"],
    isNewArrival: true,
  },
  {
    id: 76,
    name: "High-Top Canvas Sneakers",
    category: "Men",
    price: 159,
    rating: 4.7,
    reviews: 441,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#DC2626"],
    isShoe: true,
  },
  {
    id: 77,
    name: "Cable-Knit Rollneck",
    category: "Men",
    price: 179,
    originalPrice: 225,
    rating: 4.8,
    reviews: 378,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80",
    colors: ["#E5E7EB", "#111827"],
  },
  {
    id: 78,
    name: "Tapered Wool Trousers",
    category: "Men",
    price: 175,
    badge: "Hot",
    rating: 4.8,
    reviews: 489,
    viewers: 17,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    colors: ["#4B5563", "#111827"],
  },
  {
    id: 79,
    name: "Cropped Suede Bomber",
    category: "Men",
    price: 349,
    rating: 4.9,
    reviews: 562,
    viewers: 20,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827"],
  },
  {
    id: 80,
    name: "Relaxed Jersey Hoodie",
    category: "Men",
    price: 129,
    originalPrice: 159,
    rating: 4.7,
    reviews: 331,
    viewers: 11,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    colors: ["#1E293B", "#F3F4F6"],
  },
  {
    id: 81,
    name: "Oxford Button-Down Shirt",
    category: "Men",
    price: 109,
    badge: "Bestseller",
    rating: 4.8,
    reviews: 742,
    viewers: 22,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    colors: ["#F8FAFC", "#60A5FA"],
  },
  {
    id: 82,
    name: "Everyday Runner Sneakers",
    category: "Men",
    price: 189,
    badge: "New",
    rating: 4.8,
    reviews: 615,
    viewers: 18,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#FFFFFF"],
    isShoe: true,
    isNewArrival: true,
  },
  {
    id: 83,
    name: "Heavy Twill Overshirt",
    category: "Men",
    price: 135,
    rating: 4.8,
    reviews: 396,
    viewers: 13,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#14532D", "#111827"],
  },
  {
    id: 84,
    name: "Structured Trench Coat",
    category: "Men",
    price: 329,
    originalPrice: 419,
    rating: 4.9,
    reviews: 528,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    colors: ["#D6C7B2", "#111827"],
  },
{
    id: 85,
    name: "Italian Leather Tote Bag",
    category: "Accessories",
    price: 299,
    originalPrice: 379,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 845,
    viewers: 25,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827"],
  },
  {
    id: 86,
    name: "Minimalist Dress Watch",
    category: "Accessories",
    price: 349,
    badge: "New",
    rating: 4.8,
    reviews: 512,
    viewers: 17,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    colors: ["#E2E8F0", "#111827"],
    isNewArrival: true,
  },
  {
    id: 87,
    name: "Quilted Chain Shoulder Bag",
    category: "Accessories",
    price: 389,
    originalPrice: 469,
    badge: "Hot",
    rating: 4.9,
    reviews: 734,
    viewers: 23,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#991B1B"],
  },
  {
    id: 88,
    name: "Tortoiseshell Wayfarer Shades",
    category: "Accessories",
    price: 119,
    rating: 4.7,
    reviews: 389,
    viewers: 13,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827"],
  },
  {
    id: 89,
    name: "Brass Buckle Leather Belt",
    category: "Accessories",
    price: 95,
    badge: "New",
    rating: 4.8,
    reviews: 421,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#B45309"],
    isNewArrival: true,
  },
  {
    id: 90,
    name: "Compact Flap Crossbody",
    category: "Accessories",
    price: 189,
    originalPrice: 239,
    rating: 4.8,
    reviews: 567,
    viewers: 18,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    colors: ["#0F172A", "#F3F4F6"],
  },
  {
    id: 91,
    name: "Automatic Steel Watch",
    category: "Accessories",
    price: 649,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 698,
    viewers: 21,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    colors: ["#E2E8F0", "#D97706"],
  },
  {
    id: 92,
    name: "Pebbled Leather Cardholder",
    category: "Accessories",
    price: 79,
    rating: 4.7,
    reviews: 315,
    viewers: 10,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
  },
  {
    id: 93,
    name: "Gold Link Bracelet Watch",
    category: "Accessories",
    price: 499,
    originalPrice: 599,
    rating: 4.8,
    reviews: 452,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    colors: ["#D97706", "#E2E8F0"],
  },
  {
    id: 94,
    name: "Structured Top-Handle Bag",
    category: "Accessories",
    price: 319,
    badge: "New",
    rating: 4.9,
    reviews: 583,
    viewers: 19,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
    isNewArrival: true,
  },
  {
    id: 95,
    name: "Oversized Acetate Sunglasses",
    category: "Accessories",
    price: 129,
    originalPrice: 159,
    rating: 4.8,
    reviews: 476,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#D97706"],
  },
  {
    id: 96,
    name: "Suede Saddle Bag",
    category: "Accessories",
    price: 259,
    badge: "Hot",
    rating: 4.8,
    reviews: 521,
    viewers: 17,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827"],
  },
  {
    id: 97,
    name: "Silver Pin-Buckle Belt",
    category: "Accessories",
    price: 85,
    rating: 4.7,
    reviews: 289,
    viewers: 11,
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#374151"],
  },
  {
    id: 98,
    name: "Diver Bezel Watch",
    category: "Accessories",
    price: 729,
    originalPrice: 899,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 789,
    viewers: 24,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    colors: ["#1E293B", "#E2E8F0"],
  },
  {
    id: 99,
    name: "Soft Pebbled Shopper",
    category: "Accessories",
    price: 239,
    rating: 4.8,
    reviews: 408,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#B45309"],
  },
  {
    id: 100,
    name: "Round Wire Sunglasses",
    category: "Accessories",
    price: 109,
    badge: "New",
    rating: 4.7,
    reviews: 342,
    viewers: 12,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    colors: ["#D97706", "#111827"],
    isNewArrival: true,
  },
  {
    id: 101,
    name: "Mini Leather Bucket Bag",
    category: "Accessories",
    price: 219,
    originalPrice: 279,
    rating: 4.8,
    reviews: 467,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
  },
  {
    id: 102,
    name: "Leather Strap Quartz Watch",
    category: "Accessories",
    price: 269,
    rating: 4.8,
    reviews: 394,
    viewers: 13,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827"],
  },
  {
    id: 103,
    name: "Emboss Croco Clutch Bag",
    category: "Accessories",
    price: 249,
    badge: "Hot",
    rating: 4.8,
    reviews: 358,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#7F1D1D"],
  },
  {
    id: 104,
    name: "Wide Leather Dress Belt",
    category: "Accessories",
    price: 99,
    originalPrice: 129,
    rating: 4.7,
    reviews: 274,
    viewers: 10,
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
    colors: ["#78350F", "#111827"],
  },
  {
    id: 105,
    name: "Skeleton Dial Watch",
    category: "Accessories",
    price: 849,
    badge: "New",
    rating: 4.9,
    reviews: 519,
    viewers: 18,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#E2E8F0"],
    isNewArrival: true,
  },
  {
    id: 106,
    name: "Structured Travel Duffel",
    category: "Accessories",
    price: 359,
    originalPrice: 439,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 628,
    viewers: 21,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
  },
  {
    id: 107,
    name: "Polarized Shield Sunglasses",
    category: "Accessories",
    price: 139,
    rating: 4.8,
    reviews: 381,
    viewers: 14,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#475569"],
  },
  {
    id: 108,
    name: "Chain Strap Pouch Bag",
    category: "Accessories",
    price: 169,
    originalPrice: 209,
    rating: 4.7,
    reviews: 312,
    viewers: 12,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#D97706"],
  },
  {
    id: 109,
    name: "Brushed Gold Cuff Watch",
    category: "Accessories",
    price: 429,
    rating: 4.8,
    reviews: 403,
    viewers: 15,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    colors: ["#D97706", "#111827"],
  },
  {
    id: 110,
    name: "Signature Zip Folio Bag",
    category: "Accessories",
    price: 229,
    badge: "New",
    rating: 4.8,
    reviews: 446,
    viewers: 16,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    colors: ["#111827", "#78350F"],
    isNewArrival: true,
  },
];

const FREE_SHIPPING_THRESHOLD = 75;

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(11 * 3600);

  const [category, setCategory] = useState<Category>("All");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchBar, setShowSearchBar] = useState(false);

  const [likedIds, setLikedIds] = useState<number[]>([3]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState("");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState("");

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 11 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (totalSec: number) => {
    const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${h} : ${m} : ${s}`;
  };

  const filteredProducts = useMemo(() => {
    let list = [...SEED_PRODUCTS];

    if (category === "New Arrivals") {
      list = list.filter((p) => p.isNewArrival);
    } else if (category === "Sale") {
      list = list.filter((p) => Boolean(p.originalPrice));
    } else if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }

    if (priceFilter === "under100") list = list.filter((p) => p.price < 100);
    if (priceFilter === "100to300")
      list = list.filter((p) => p.price >= 100 && p.price <= 300);
    if (priceFilter === "300to600")
      list = list.filter((p) => p.price > 300 && p.price <= 600);
    if (priceFilter === "over600") list = list.filter((p) => p.price > 600);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "reviews":
        list.sort((a, b) => b.reviews - a.reviews);
        break;
      case "newest":
        list.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return list;
  }, [category, priceFilter, sortBy, searchQuery]);

  const toggleLike = (id: number, name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedIds((prev) => {
      const exists = prev.includes(id);
      notify(
        exists ? `Removed ${name} from favorites` : `Saved ${name} to favorites`
      );
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors[0] || "#111827");
    setSelectedSize("");
    setQuantity(1);
    setSizeError("");
  };

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    if (!selectedSize) {
      setSizeError("Please select a size before adding to your bag.");
      return;
    }
    setSizeError("");
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === selectedProduct.id &&
          item.color === selectedColor &&
          item.size === selectedSize
      );
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = {
          ...copy[idx],
          quantity: Math.min(10, copy[idx].quantity + quantity),
        };
        return copy;
      }
      return [
        ...prev,
        {
          product: selectedProduct,
          color: selectedColor,
          size: selectedSize,
          quantity,
        },
      ];
    });
    notify(`Added ${selectedProduct.name} (${selectedSize}) to cart`);
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] ?? 0 : 0;
  const finalTotal = Math.max(0, subtotal * (1 - discountRate));
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      notify(`Promo ${code} applied (${Math.round(PROMO_CODES[code] * 100)}% off)`);
    } else {
      notify("Try STARZ20, SALE15, or WELCOME10");
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes("@")) {
      notify("Please enter a valid email address.");
      return;
    }
    notify("Welcome to STARZ1I! Use code STARZ20 for 20% off.");
    setNewsletterEmail("");
  };

  const scrollToCatalog = (nextCat?: Category) => {
    if (nextCat) setCategory(nextCat);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const sizeOptions = selectedProduct?.isShoe
    ? ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"]
    : ["XS", "S", "M", "L", "XL"];

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-slate-950 text-slate-100"
          : "min-h-screen bg-white text-slate-900"
      }
    >
      {/* Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-indigo-600 text-white text-xs sm:text-sm py-2 px-4 flex items-center justify-between">
          <div className="mx-auto font-medium">{ANNOUNCEMENTS[announcementIdx]}</div>
          <button
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="ml-3 opacity-80 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur ${
          darkMode
            ? "bg-slate-950/90 border-slate-800"
            : "bg-white/90 border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              setCategory("All");
              setPriceFilter("all");
              setSearchQuery("");
            }}
            className="text-xl font-extrabold tracking-tight text-indigo-600"
          >
            STARZ1I
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            {(
              ["All", "New Arrivals", "Women", "Men", "Accessories", "Sale"] as Category[]
            ).map((tab) => (
              <button
                key={tab}
                onClick={() => setCategory(tab)}
                className={
                  category === tab
                    ? "text-indigo-600 font-bold"
                    : "opacity-75 hover:opacity-100"
                }
              >
                {tab}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSearchBar((s) => !s)}
              className="p-2 rounded-lg hover:bg-indigo-500/10"
              aria-label="Toggle search"
            >
              🔍
            </button>
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="p-2 rounded-lg hover:bg-indigo-500/10"
              aria-label="Toggle theme"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
            >
              Bag ({totalBagCount})
            </button>
          </div>
        </div>

        {showSearchBar && (
          <div className="max-w-7xl mx-auto px-4 pb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shirts, bags, watches, sneakers..."
              className={`w-full px-4 py-2 rounded-lg border text-sm ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-white"
                  : "bg-slate-50 border-slate-300"
              }`}
            />
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div
          className={`rounded-2xl p-8 md:p-12 ${
            darkMode ? "bg-slate-900" : "bg-indigo-50/70"
          }`}
        >
          <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
            STARZ1I Curated Edit
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight max-w-2xl">
            Elevate Your Style
          </h1>
          <p className="mt-3 text-base opacity-80 max-w-xl">
            Discover timeless elegance and modern sophistication across fashion,
            timepieces, footwear, and accessories.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => scrollToCatalog("All")}
              className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700"
            >
              Shop Collection
            </button>
            <button
              onClick={() => scrollToCatalog("New Arrivals")}
              className={`px-5 py-2.5 rounded-lg border font-medium ${
                darkMode
                  ? "border-slate-700 hover:bg-slate-800"
                  : "border-slate-300 bg-white hover:bg-slate-50"
              }`}
            >
              View Lookbook
            </button>
          </div>
        </div>

        {/* Flash Sale Banner */}
        <div className="mt-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-medium">
            ⚡ <strong>Flash Sale</strong> — Sale edits up to 30% off! Ends in:{" "}
            <span className="font-mono font-bold ml-1">
              {formatCountdown(secondsLeft)}
            </span>
          </div>
          <button
            onClick={() => setCategory("Sale")}
            className="text-xs sm:text-sm font-semibold underline underline-offset-4"
          >
            Shop Sale →
          </button>
        </div>
      </section>

      {/* Catalog & Filters */}
      <main id="catalog" className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold">
              {category === "All" ? "Featured Collection" : category}
            </h2>
            <p className="text-sm opacity-70">
              {filteredProducts.length} products available
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              className={`px-3 py-2 rounded-lg border text-sm ${
                darkMode
                  ? "bg-slate-900 border-slate-700"
                  : "bg-white border-slate-300"
              }`}
            >
              <option value="all">All Prices</option>
              <option value="under100">Under £100</option>
              <option value="100to300">£100 – £300</option>
              <option value="300to600">£300 – £600</option>
              <option value="over600">Over £600</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className={`px-3 py-2 rounded-lg border text-sm ${
                darkMode
                  ? "bg-slate-900 border-slate-700"
                  : "bg-white border-slate-300"
              }`}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-14 border rounded-xl border-dashed">
            <p className="mb-3 opacity-80">No products match your current filters.</p>
            <button
              onClick={() => {
                setCategory("All");
                setPriceFilter("all");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isLiked = likedIds.includes(product.id);
              const discountPct = product.originalPrice
                ? Math.round(
                    ((product.originalPrice - product.price) /
                      product.originalPrice) *
                      100
                  )
                : null;

              return (
                <article
                  key={product.id}
                  onClick={() => openModal(product)}
                  className={`group cursor-pointer rounded-xl border overflow-hidden transition hover:shadow-md ${
                    darkMode
                      ? "bg-slate-900 border-slate-800"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5 flex gap-1.5">
                      {product.badge && (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded bg-indigo-600 text-white">
                          {product.badge}
                        </span>
                      )}
                      {discountPct && (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded bg-rose-600 text-white">
                          -{discountPct}%
                        </span>
                      )}
                    </div>
                    <button
                      onClick={(e) => toggleLike(product.id, product.name, e)}
                      aria-label="Favorite product"
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow"
                    >
                      {isLiked ? "❤️" : "🤍"}
                    </button>
                  </div>

                  <div className="p-4">
                    <p className="text-xs uppercase tracking-wider opacity-60">
                      {product.category}
                    </p>
                    <h3 className="font-semibold mt-0.5 truncate">
                      {product.name}
                    </h3>
                    <p className="text-xs opacity-75 mt-1">
                      ★ {product.rating} ({product.reviews.toLocaleString()})
                    </p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-bold text-base">£{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-xs line-through opacity-55">
                          £{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Newsletter & Footer */}
      <footer
        className={`border-t py-12 px-4 ${
          darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-bold">Join the STARZ1I Club</h3>
            <p className="text-sm opacity-75 mt-1">
              Get 20% off your first order with code <strong>STARZ20</strong>.
            </p>
          </div>
          <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className={`flex-1 px-4 py-2 rounded-lg border text-sm ${
                darkMode
                  ? "bg-slate-950 border-slate-700 text-white"
                  : "bg-white border-slate-300"
              }`}
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
            >
              Subscribe
            </button>
          </form>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-500/15 flex flex-wrap justify-between text-xs opacity-70">
          <span>© 2026 STARZ1I. All rights reserved.</span>
          <span>hello@starz1i.com • +44 20 7123 4567</span>
        </div>
      </footer>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div
            className={`max-w-2xl w-full rounded-2xl overflow-hidden grid md:grid-cols-2 ${
              darkMode ? "bg-slate-900" : "bg-white"
            }`}
          >
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-64 md:h-full object-cover"
            />
            <div className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-xs font-semibold text-indigo-600">
                    👀 {selectedProduct.viewers} people viewing this
                  </span>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="opacity-70 hover:opacity-100"
                  >
                    ✕
                  </button>
                </div>
                <h3 className="text-xl font-bold mt-2">{selectedProduct.name}</h3>
                <p className="text-lg font-bold mt-1">£{selectedProduct.price}</p>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase opacity-70 mb-1.5">
                    Color
                  </p>
                  <div className="flex gap-2">
                    {selectedProduct.colors.map((hex) => (
                      <button
                        key={hex}
                        onClick={() => setSelectedColor(hex)}
                        style={{ backgroundColor: hex }}
                        className={`w-6 h-6 rounded-full border ${
                          selectedColor === hex ? "ring-2 ring-indigo-600" : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase opacity-70 mb-1.5">
                    Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => {
                          setSelectedSize(sz);
                          setSizeError("");
                        }}
                        className={`px-3 py-1 rounded border text-xs font-medium ${
                          selectedSize === sz
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "border-slate-300"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  {sizeError && (
                    <p className="text-xs text-rose-500 mt-1.5">{sizeError}</p>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span className="text-xs font-semibold uppercase opacity-70">
                    Qty
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded border"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-7 h-7 rounded border"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="mt-6 w-full py-2.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
              >
                Add to Bag — £{selectedProduct.price * quantity}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div
            className={`w-full max-w-md h-full p-6 flex flex-col justify-between ${
              darkMode ? "bg-slate-950" : "bg-white"
            }`}
          >
            <div className="overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b">
                <h3 className="font-bold text-lg">Your Bag ({totalBagCount})</h3>
                <button onClick={() => setCartOpen(false)}>✕</button>
              </div>

              <div className="mt-4">
                <p className="text-xs opacity-75 mb-1.5">
                  {subtotal >= FREE_SHIPPING_THRESHOLD
                    ? "🎉 You unlocked Free UK Shipping!"
                    : `Add £${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(
                        0
                      )} more for Free Shipping (£75 threshold)`}
                </p>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    style={{ width: `${shippingProgress}%` }}
                    className="h-full bg-indigo-600 transition-all"
                  />
                </div>
              </div>

              {cart.length === 0 ? (
                <p className="text-sm opacity-70 py-12 text-center">
                  Your bag is currently empty.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {cart.map((item, i) => (
                    <div
                      key={`${item.product.id}-${item.size}-${i}`}
                      className="flex justify-between items-center border-b pb-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-xs opacity-70">
                          Size: {item.size} • Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-bold">
                        £{item.product.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t">
                <div className="flex justify-between font-bold mb-3">
                  <span>Subtotal</span>
                  <span>£{subtotal}</span>
                </div>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutStep(1);
                    setCheckoutOpen(true);
                  }}
                  className="w-full py-2.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3-Step Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div
            className={`max-w-md w-full rounded-2xl p-6 ${
              darkMode ? "bg-slate-900" : "bg-white"
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Checkout — Step {checkoutStep} of 3</h3>
              <button onClick={() => setCheckoutOpen(false)}>✕</button>
            </div>

            {checkoutStep === 1 && (
              <div className="space-y-3 text-sm">
                <input
                  placeholder="Full name"
                  className="w-full px-3 py-2 rounded border text-slate-900"
                />
                <input
                  placeholder="Street address & City"
                  className="w-full px-3 py-2 rounded border text-slate-900"
                />
                <input
                  placeholder="Postcode"
                  className="w-full px-3 py-2 rounded border text-slate-900"
                />
                <button
                  onClick={() => setCheckoutStep(2)}
                  className="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {checkoutStep === 2 && (
              <div className="space-y-3 text-sm">
                <div className="flex gap-2">
                  <input
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo (STARZ20, SALE15)"
                    className="flex-1 px-3 py-2 rounded border text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="px-3 py-2 rounded bg-slate-800 text-white"
                  >
                    Apply
                  </button>
                </div>
                <input
                  placeholder="Card number (demo only)"
                  className="w-full px-3 py-2 rounded border text-slate-900"
                />
                <div className="flex justify-between font-bold pt-2">
                  <span>Total to pay</span>
                  <span>£{finalTotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => {
                    setOrderRef(`STZ-${Math.floor(100000 + Math.random() * 900000)}`);
                    setCart([]);
                    setAppliedPromo(null);
                    setCheckoutStep(3);
                  }}
                  className="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold"
                >
                  Place Demo Order
                </button>
              </div>
            )}

            {checkoutStep === 3 && (
              <div className="text-center py-4 space-y-2">
                <p className="text-2xl">✅</p>
                <h4 className="font-bold text-lg">Order Confirmed</h4>
                <p className="text-sm opacity-80">Reference: {orderRef}</p>
                <p className="text-xs opacity-70">
                  Estimated delivery: 3–5 business days.
                </p>
                <button
                  onClick={() => setCheckoutOpen(false)}
                  className="mt-3 px-5 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs sm:text-sm shadow-lg border border-white/10">
          {toastMessage}
        </div>
      )}
    </div>
  );
}