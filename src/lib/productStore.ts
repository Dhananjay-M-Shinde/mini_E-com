import initialProducts from '../data/products.json'

export type Product = {
  id: string
  name: string
  price: number
  category: string
  rating: number
  stock: number
  image?: string
  description?: string
}

const STORAGE_KEY = 'shop_products'

function loadFromStorage(): Product[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as Product[]
  } catch {
    return null
  }
}

function saveToStorage(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  try {
    // notify same-window listeners that products changed
    window.dispatchEvent(new Event('productsUpdated'))
  } catch {
    // ignore in non-browser environments
  }
}

export function getAllProducts(): Product[] {
  const fromStorage = loadFromStorage()
  if (fromStorage) return fromStorage
  // ensure types align (json has numbers already)
  const mapped = (initialProducts as any[]).map(p => ({ ...p })) as Product[]
  saveToStorage(mapped)
  return mapped
}

export function getProductById(id: string) {
  return getAllProducts().find(p => p.id === id)
}

export function updateProduct(id: string, changes: Partial<Product>) {
  const products = getAllProducts()
  const idx = products.findIndex(p => p.id === id)
  if (idx === -1) return null
  const updated = { ...products[idx], ...changes }
  products[idx] = updated
  saveToStorage(products)
  return updated
}

export function addProduct(product: Product) {
  const products = getAllProducts()
  products.unshift(product)
  saveToStorage(products)
}

export function decrementStock(items: { id: string; qty: number }[]) {
  const products = getAllProducts()
  for (const it of items) {
    const p = products.find(x => x.id === it.id)
    if (p) {
      p.stock = Math.max(0, p.stock - it.qty)
    }
  }
  saveToStorage(products)
}
