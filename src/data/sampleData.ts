// Hard-coded sample data for building the UI before any state logic exists.
// Shaped like DummyJSON responses. For realistic data, replace these arrays
// with JSON copied from https://dummyjson.com/products?limit=12 and
// https://dummyjson.com/products/categories in your browser.

import type { Category, Product } from '../features/products/types';
import type { CartItem } from '../features/cart/types';

const img = (category: string, slug: string) => ({
  thumbnail: `https://cdn.dummyjson.com/product-images/${category}/${slug}/thumbnail.webp`,
  images: [`https://cdn.dummyjson.com/product-images/${category}/${slug}/1.webp`],
});

export const sampleProducts: Product[] = [
  {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    description: 'A popular mascara known for its volumizing and lengthening effects.',
    category: 'beauty',
    price: 9.99,
    rating: 2.56,
    stock: 99,
    ...img('beauty', 'essence-mascara-lash-princess'),
  },
  {
    id: 2,
    title: 'Eyeshadow Palette with Mirror',
    description: 'A versatile range of eyeshadow shades with a built-in mirror.',
    category: 'beauty',
    price: 19.99,
    rating: 2.86,
    stock: 34,
    ...img('beauty', 'eyeshadow-palette-with-mirror'),
  },
  {
    id: 6,
    title: 'Calvin Klein CK One',
    description: 'A classic unisex fragrance with a fresh and clean scent.',
    category: 'fragrances',
    price: 49.99,
    rating: 4.37,
    stock: 29,
    ...img('fragrances', 'calvin-klein-ck-one'),
  },
  {
    id: 11,
    title: 'Annibale Colombo Bed',
    description: 'A luxurious bed crafted with high-quality materials.',
    category: 'furniture',
    price: 1899.99,
    rating: 4.77,
    stock: 0,
    ...img('furniture', 'annibale-colombo-bed'),
  },
  {
    id: 16,
    title: 'Apple',
    description: 'Fresh and crisp apples, perfect for snacking or baking.',
    category: 'groceries',
    price: 1.99,
    rating: 4.19,
    stock: 9,
    ...img('groceries', 'apple'),
  },
  {
    id: 121,
    title: 'iPhone 5s',
    description: 'A classic smartphone with a compact design and a fingerprint sensor.',
    category: 'smartphones',
    price: 199.99,
    rating: 2.83,
    stock: 25,
    ...img('smartphones', 'iphone-5s'),
  },
];

export const sampleCategories: Category[] = [
  { slug: 'beauty', name: 'Beauty' },
  { slug: 'fragrances', name: 'Fragrances' },
  { slug: 'furniture', name: 'Furniture' },
  { slug: 'groceries', name: 'Groceries' },
  { slug: 'smartphones', name: 'Smartphones' },
];

export const sampleCart: CartItem[] = [
  {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    price: 9.99,
    thumbnail: sampleProducts[0].thumbnail,
    quantity: 2,
  },
  {
    id: 6,
    title: 'Calvin Klein CK One',
    price: 49.99,
    thumbnail: sampleProducts[2].thumbnail,
    quantity: 1,
  },
];
