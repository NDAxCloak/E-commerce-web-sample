/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, InstagramPost, UserReview } from './types';

export const BRAND_STORY = {
  title: "The Pallu Stories",
  tagline: "Where Heritage Meets the Elegant Modern Drape",
  logline: "Hand-curated narratives of weavers, metalsmiths, and slow-woven poetry designed for those who celebrate heirloom quality.",
  aboutBrief: "Born from a deep love for the quiet sophistication of Indian handlooms, ancient styling secrets, and handcrafted ornamentations, The Pallu Stories is a sanctuary of classic sarees, antique temple jewellery, and exquisite legacy accessories. We celebrate the unique visual language of local artisans, weaving their skill straight into modern wardrobes.",
  interiorBrief: "Every weave and custom jewel we offer is housed conceptually in a layout reflecting our physical aesthetics: raw clay plaster, warm high-contrast brass fittings, dried wild-grass installations, and minimalist geometric alcoves constructed to highlight pure handcraft.",
  artisanPhilosophy: "We do not believe in mass-manufactured luxury. Every saree represents between 40 to 180 hours of meticulous, single-origin handwork. Every necklace set represents a timeless conversation between Jaipur artisans, kundan settings, and natural, unrefined glass gemstones.",
};

export const INSTAGRAM_LOOKBOOK: InstagramPost[] = [
  {
    id: "insta_1",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    likes: "2,430",
    caption: "The grace of a Crimson Mulberry Silk drape, paired with our Victorian Emerald Kundan Choker. Crafting tales of antique elegance. #ThePalluStories #HandwovenHeritage",
    relatedProductId: "saree_1"
  },
  {
    id: "insta_2",
    imageUrl: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
    likes: "1,890",
    caption: "Woven in the heart of Banaras. A rich zari pallu reflecting twilight hues in pure Katan Silk. Experience luxury that breathes. #Banarasisilks #SlowFashion",
    relatedProductId: "saree_2"
  },
  {
    id: "insta_3",
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    likes: "3,120",
    caption: "Details that define you. Exquisite 22k gold plated Kundan setting with untreated seed pearls. Designed to be an heirloom passed down generations. #EthicJewellery #KundanLove",
    relatedProductId: "jewel_1"
  },
  {
    id: "insta_4",
    imageUrl: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80",
    likes: "1,540",
    caption: "A vintage velvet potli heavily adorned with Zardosi threads. Complete your festive ensemble with accessories that murmur grace. #HeritageBags #StyleInspiration",
    relatedProductId: "acc_1"
  },
  {
    id: "insta_5",
    imageUrl: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=800&q=80",
    likes: "2,210",
    caption: "Our signature Pastel Linen Saree - soft, airy, and beautifully modern. Designed for your warm afternoon meetings and candle-lit dinners alike. #LinenStore #MinimalistChic",
    relatedProductId: "saree_3"
  },
  {
    id: "insta_6",
    imageUrl: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80",
    likes: "1,980",
    caption: "Handcrafted Jhumkas in antique silver finish. Engraved patterns inspired by the arches of Udaipur. #BohoJewelry #UdaipurHeritage",
    relatedProductId: "jewel_2"
  }
];

export const PRODUCTS: Product[] = [
  // SAREES
  {
    id: "saree_1",
    name: "Aura of Crimson Katan Silk Saree",
    price: 320,
    category: "saree",
    subCategory: "Katan Silk",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=90",
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=90",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "An opulent crimson saree woven in pure mulberry silk. It boasts deep floral gold-thread (Zari) borders and a breathtaking heavy pallu. Handloomed over a period of 16 days, this piece represents traditional luxury at its pinnacle.",
    details: [
      "Material: 100% Pure Mulberry Silk (Katan)",
      "Weaving Technique: Hand-interlaced Kadwa Zari",
      "Drape Duration: 140 Hours of Master-Craftsman looping",
      "Length: 5.5 meters, plus 1 meter unstitched blouse fabric",
      "Care: Dry clean only. Protect from abrasive surfaces to save delicate threads."
    ],
    heritage: "Woven by the family of fifth-generation master weavers in Madanpura, Varanasi. This design features the ancient 'Amru' motif, a signature pattern of medieval royal Indian courts.",
    rating: 4.9,
    reviewsCount: 18,
    inStock: true,
    bestseller: true
  },
  {
    id: "saree_2",
    name: "Classic Emerald Banarasi Brocade Saree",
    price: 410,
    category: "saree",
    subCategory: "Banarasi",
    image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=90",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "Deep, mysterious emerald teal handloom saree adorned with heavy Shikargah hunting-motif gold patterns. The rich texture creates an impeccable fall on the body, perfect for grand evening affairs and bridal ensembles.",
    details: [
      "Material: Premium Silk with Real Gilded Silver-gilt Zari Threads",
      "Weaving Technique: Traditional Banarasi Jacquard",
      "Drape Duration: 210 Hours of concentrated loomwork",
      "Includes: Silk Mark certified stamp of authenticity",
      "Care: Wrap in fine muslin cloth. Store in a cool dark space."
    ],
    heritage: "Hand-curated in Bengal's traditional weaving districts. The intricate gold and green zari reflects local temple arch designs dating back to the 16th century Pala Dynasty.",
    rating: 5.0,
    reviewsCount: 12,
    inStock: true,
    bestseller: false
  },
  {
    id: "saree_3",
    name: "Ethereal Pastel Linen Saree with Tassels",
    price: 180,
    category: "saree",
    subCategory: "Linen",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=90",
      "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "A breezy, high-contrast, modern pastel linen-cotton saree designed for summer ease. Adorned with delicate hand-knotted pom-pom tassels on the pallu and thin silver border lines.",
    details: [
      "Material: 70% Belgian Linen, 30% Egyptian Cotton",
      "Weaving Technique: Loose-weave light handloom",
      "Drape Duration: 45 Hours",
      "Feel: Refreshingly light, structural, high-breathability",
      "Includes: Matching running blouse piece of 80cm"
    ],
    heritage: "Sourced locally from the active handloom clusters of Phulia, Bengal, where weavers merge modern European pastel aesthetics with ancient Indian thread spinning techniques.",
    rating: 4.7,
    reviewsCount: 22,
    inStock: true,
    bestseller: true
  },

  // JEWELRY
  {
    id: "jewel_1",
    name: "Royal Jaipur Kundan Choker Necklace",
    price: 195,
    category: "jewelry",
    subCategory: "Kundan Necklaces",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=90",
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "Crafted with ancient Kundan setting methods, in gold-gilded premium copper alloy. Impeccably studded with untreated premium glass stones and lined with double layers of natural fresh-water seed pearls.",
    details: [
      "Base: Hallmarked Premium Copper Gilded in 22k Yellow Gold",
      "Stones: Hand-cut glass Kundan stones, natural pearls, and onyx drop-beads",
      "Closure: Adjustable matching silken dori (thread-drawstring) closure",
      "Includes: Premium velvet storage drawer and certification card",
      "Weight: 120 grams (balanced for lightweight day-long wear)"
    ],
    heritage: "Fashioned by native Jaipur goldsmiths in the Johari Bazaar colony, utilizing multi-step techniques passed down from Mughal royal jewelry makers.",
    rating: 4.9,
    reviewsCount: 31,
    inStock: true,
    bestseller: true
  },
  {
    id: "jewel_2",
    name: "Ornate Silver Antique Jhumka Earrings",
    price: 85,
    category: "jewelry",
    subCategory: "Earrings",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1000&q=90",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "Breathtaking multi-tiered, oxidized silver jhumka earrings featuring hand-engraved peacock motifs and tiny freshwater pearl drops. Inspired by historic architecture, they ring a subtle musical sound with movement.",
    details: [
      "Material: 92.5 Sterling Silver (Oxidized Finish)",
      "Gem: High-grade lab turquoise and tiny seed pearls",
      "Length: 3.2 inches total drop height",
      "Lock: Secure push-back lock with extra transparent rubber cushions",
      "Nickel Free: Hypoallergenic for all sensitive skin types"
    ],
    heritage: "Hand-molded in Udaipur. The detailed lattice structures replicate the jaali work pattern of the iconic Lake Palace balconies.",
    rating: 4.8,
    reviewsCount: 45,
    inStock: true,
    bestseller: false
  },
  {
    id: "jewel_3",
    name: "Victorian Ruby-Glass Filigree Bangles (Pair)",
    price: 110,
    category: "jewelry",
    subCategory: "Bangles",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "A pair of highly decorative filigree structural bracelets that combine rustic Victorian silver borders with warm rose-gold finishes. Beautifully set with custom ruby-red artisan glass layers.",
    details: [
      "Material: Premium brass core with dual silver & 18k rose gold plating",
      "Set Contents: 2 matching openable locking bangles",
      "Size Range: Sizable with side snap hinges (fits size 2.4 to 2.8 comfortably)",
      "Style Tip: Pair with either casual pastel linen or heavy pure silk drapes"
    ],
    heritage: "Inspired by antique royal assets in Hyderabad's Chowmahalla Palace, demonstrating the unique fusion of European Victorian aesthetics with Southern Deccan royalty.",
    rating: 4.6,
    reviewsCount: 16,
    inStock: false,
    bestseller: false
  },

  // ACCESSORIES
  {
    id: "acc_1",
    name: "Zardosi Embroidered Midnight Velvet Potli Bag",
    price: 95,
    category: "accessories",
    subCategory: "Bags & Purses",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=90",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "A gorgeous, deep plush velvet pouch bag adorned with classical gold-metallic threads (Dabka and Zardosi work) forming elegant leaf structures. Designed to cinch effortlessly with golden tassel cords.",
    details: [
      "Material: 100% Cotton Velvet, Satin lining inside",
      "Embroidery: Hand-stitched gold metallic wires and micro-beading",
      "Dimensions: 8 inches high, 6 inches diameter base",
      "Carrying: Hand-made beaded wristlets/handles to swing gracefully",
      "Capacity: Easily holds phone, lipstick, and key pouches"
    ],
    heritage: "Each potli bag is embroidered by skilled male karkhana artisans in Lucknow, preserving the historic hand-sewing patterns introduced during the Nawabi era.",
    rating: 4.9,
    reviewsCount: 19,
    inStock: true,
    bestseller: true
  },
  {
    id: "acc_2",
    name: "Golden-Tassel Pure Brass Gajra Hair Ring",
    price: 52,
    category: "accessories",
    subCategory: "Hair Jewelry",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "A contemporary hair charm crafted entirely in pure polished brass. Lined with cascading delicate chainlets that mimic the fall of natural jasmine (gajra) string buds around hair buns.",
    details: [
      "Material: 100% Pure Recycled Brass with glossy protective coating",
      "Attachment: Integrated flexible central hair-comb that slots snugly into top bun",
      "Length: Hanging chains extend 5 inches gracefully",
      "Weight: 45 grams, balanced for maximum support"
    ],
    heritage: "A beautiful revival of Tamil 'Jadanagam' temple hair-sculpts, handcrafted by copper-ware artisans in Thanjavur.",
    rating: 4.7,
    reviewsCount: 14,
    inStock: true,
    bestseller: false
  },
  {
    id: "acc_3",
    name: "Heirloom Pashmina Blend Tassel Shawl",
    price: 165,
    category: "accessories",
    subCategory: "Shawls & Stoles",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=90"
    ],
    description: "An incredibly soft, tissue-weight Pashmina blend shawl decorated with subtle floral patterns on the borders and hand-braided wool tassels. Ideal for layering over fine cotton sarees during breezy evenings.",
    details: [
      "Material: 60% Kashmiri Pashmina Fine Wool, 40% Mulberry Silk Blend",
      "Feel: Luxurious, lightweight luxury, high-warmth capacity",
      "Dimensions: 80 inches long, 28 inches width",
      "Authenticity: Handloomed in the valleys of Srinagar",
      "Care: Gentle cold hand wash or dry clean only"
    ],
    heritage: "Woven on manual wooden treadle looms in Kashmir. Features the signature paisley motif, which represents the fertility shoot of cypress pines.",
    rating: 5.0,
    reviewsCount: 20,
    inStock: true,
    bestseller: true
  }
];

export const CLIENT_REVIEWS: UserReview[] = [
  {
    id: "rev_1",
    userName: "Sanjana Roy",
    rating: 5,
    comment: "The crimson katan silk exceeds all expectations. The weight of the silk, the intricate zari borders, and the incredible gold radiance makes it feel like absolute royalty. Customer support was incredibly helpful during my drape consultation!",
    date: "May 12, 2026"
  },
  {
    id: "rev_2",
    userName: "Ananya Deshmukh",
    rating: 5,
    comment: "I purchased the Royal Choker along with the green Banarasi. The aesthetics of the website felt high-end, but holding the pieces physically in hand truly proved their artisan quality. Packaging was filled with jasmine petals!",
    date: "April 29, 2026"
  },
  {
    id: "rev_3",
    userName: "Meera Nair",
    rating: 4,
    comment: "The Linen Saree is my absolute go-to for regular gallery openings and formal meetings. It is breathable and looks wonderfully minimal. Highly recommended!",
    date: "April 15, 2026"
  }
];
