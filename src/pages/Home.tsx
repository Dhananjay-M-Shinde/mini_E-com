import React, { useMemo, useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { getAllProducts, Product } from '../lib/productStore'

export default function Home() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')

  const [productsData, setProductsData] = useState<Product[]>([])

  useEffect(() => {
    setProductsData(getAllProducts())
    const onUpdate = () => setProductsData(getAllProducts())
    window.addEventListener('productsUpdated', onUpdate)
    return () => window.removeEventListener('productsUpdated', onUpdate)
  }, [])

  const products = useMemo(() => {
    return productsData.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) && (type ? p.category === type : true))
  }, [productsData, query, type])

  const types = Array.from(new Set(getAllProducts().map(p=>p.category)))

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Discover Products</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input 
              placeholder="🔍 Search products..." 
              value={query} 
              onChange={e=>setQuery(e.target.value)} 
              className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600 transition" 
            />
          </div>
          <select 
            value={type} 
            onChange={e=>setType(e.target.value)} 
            className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600 transition bg-white"
          >
            <option value="">All Categories</option>
            {types.map(t=> <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>
      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found</p>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map(p=> <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
