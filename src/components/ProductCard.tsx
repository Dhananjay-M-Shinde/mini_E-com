import React from 'react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/price'

export default function ProductCard({ product }: { product: any }) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
        <div className="text-6xl opacity-30 group-hover:scale-110 transition-transform duration-300">📦</div>
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition line-clamp-2 text-sm">{product.name}</h3>
        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="text-lg font-bold text-indigo-600">{formatPrice(product.price)}</p>
            <div className="flex items-center mt-1">
              <span className="text-yellow-400">★</span>
              <span className="text-xs text-gray-600 ml-1">{product.rating}</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">{product.stock} left</p>
          </div>
        </div>
        <Link to={`/product/${product.id}`} className="mt-4 block w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition text-center">
          View Details
        </Link>
      </div>
    </div>
  )
}
