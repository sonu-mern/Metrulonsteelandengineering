import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/** Image for a product: its own file if listed, otherwise the category placeholder. */
export function productImage(product) {
  if (product.images && product.images.length > 0) {
    return { src: `/images/products/${product.images[0]}`, placeholder: false }
  }
  return { src: `/images/products/placeholder-${product.category}.webp`, placeholder: true }
}

export function productAlt(product) {
  return `${product.name}, ${product.grades[0]} ${product.standards[0]}, supplied by Metrulon Steel`
}
