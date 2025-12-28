import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function OrderSuccess() {
  const { id } = useParams()
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 text-center">
        <div className="text-6xl mb-6 animate-bounce">🎉</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-600 mb-6">Thank you for your purchase</p>
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 mb-6">
          <p className="text-gray-600 text-sm font-semibold">Order ID</p>
          <p className="text-2xl font-bold text-green-600 font-mono break-all">{id}</p>
        </div>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 text-left">
          <p className="text-blue-900 text-sm">
            <strong>Next Steps:</strong> A confirmation email has been sent to your registered email address. You can track your order using the Order ID above.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link to="/" className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition">
            Continue Shopping
          </Link>
          <Link to="/cart" className="block w-full border-2 border-gray-300 text-gray-900 py-3 rounded-lg font-bold hover:border-gray-400 transition">
            View Cart
          </Link>
        </div>
      </div>
    </div>
  )
}
