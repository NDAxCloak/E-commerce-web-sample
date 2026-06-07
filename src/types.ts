/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductCategory = 'saree' | 'jewelry' | 'accessories';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  subCategory: string;
  image: string;
  gallery: string[];
  description: string;
  details: string[]; // craft materials, weaving hours, care tips
  heritage: string;  // story of the craft, e.g., Weaving legacy from Banaras or artisans of Jaipur
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  bestseller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: string;
  caption: string;
  relatedProductId?: string; // Tapping will showcase or scroll to this product
}

export interface UserReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}
