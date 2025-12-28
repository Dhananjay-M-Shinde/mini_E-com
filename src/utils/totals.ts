import { CartItem } from '../context/CartContext'

export function calculateTotals(items: CartItem[]) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping = items.length > 0 ? 99 * 100 : 0
  const tax = Math.round(subtotal * 0.05)
  const grandTotal = subtotal + shipping + tax
  return { subtotal, shipping, tax, grandTotal }
}
