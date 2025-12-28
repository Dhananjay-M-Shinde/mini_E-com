import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCartDispatch } from '../context/CartContext'
import { formatPrice } from '../utils/price'
import { getProductById, Product } from '../lib/productStore'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | undefined>(undefined)
  const dispatch = useCartDispatch()
  const navigate = useNavigate()
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    if (id) setProduct(getProductById(id))
    const onUpdate = () => { if (id) setProduct(getProductById(id)) }
    window.addEventListener('productsUpdated', onUpdate)
    return () => window.removeEventListener('productsUpdated', onUpdate)
  }, [id])

  if (!product) return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
      <button onClick={() => navigate('/')} className="mt-4 text-indigo-600 hover:underline">← Back to catalog</button>
    </div>
  )

  function addToCart() {
    dispatch({ type: 'ADD_ITEM', payload: { id: product.id, name: product.name, price: product.price, qty: 1 } })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => navigate('/')} className="text-indigo-600 hover:text-indigo-700 mb-6 font-medium">← Back to catalog</button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-96 text-7xl opacity-50">
          📦
        </div>
        <div>
          <div className="mb-4">
            <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">{product.category}</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{product.name}</h1>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center">
              <span className="text-yellow-400 text-2xl">★</span>
              <span className="ml-2 text-gray-700 font-semibold">{product.rating}</span>
            </div>
            <div className="h-8 w-px bg-gray-300"></div>
            <div>
              {product.stock > 0 ? (
                <span className="text-green-600 font-semibold">✓ {product.stock} in stock</span>
              ) : (
                <span className="text-red-600 font-semibold">Out of stock</span>
              )}
            </div>
          </div>
          <p className="text-2xl font-bold text-indigo-600 mb-6">{formatPrice(product.price)}</p>
          <p className="text-gray-700 text-lg mb-8 leading-relaxed">{product.description}</p>
          <button 
            disabled={product.stock === 0} 
            onClick={addToCart} 
            className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
              addedToCart 
                ? 'bg-green-500 text-white' 
                : product.stock === 0 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl hover:scale-105'
            }`}
          >
            {addedToCart ? '✓ Added to Cart!' : '🛒 Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
