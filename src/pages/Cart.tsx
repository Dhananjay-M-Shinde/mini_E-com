import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartDispatch, useCartState } from '../context/CartContext'
import { getProductById } from '../lib/productStore'
import { formatPrice } from '../utils/price'
import { calculateTotals } from '../utils/totals'
import { InputNumber, message } from 'antd'

export default function CartPage() {
  const state = useCartState()
  const dispatch = useCartDispatch()
  const navigate = useNavigate()
  const totals = calculateTotals(state.items)

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      {state.items.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Start shopping to add items to your cart</p>
          <Link to="/" className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="hidden md:grid grid-cols-5 gap-4 bg-gray-50 p-4 font-bold text-gray-900">
                <div>Product</div>
                <div className="text-center">Price</div>
                <div className="text-center">Qty</div>
                <div className="text-right">Total</div>
                <div className="text-center">Action</div>
              </div>
              <div className="divide-y">
                {state.items.map(i=> (
                  <div key={i.id} className="grid md:grid-cols-5 gap-4 p-4 items-center">
                    <div>
                      <p className="font-semibold text-gray-900">{i.name}</p>
                      <p className="text-sm text-gray-600">{i.id}</p>
                    </div>
                    <div className="text-center font-semibold">{formatPrice(i.price)}</div>
                    <div className="flex justify-center">
                      <InputNumber
                        min={1}
                        value={i.qty}
                        onChange={(val) => {
                          const raw = Number(val || 1)
                          const product = getProductById(i.id)
                          const max = product ? product.stock : Number.MAX_SAFE_INTEGER
                          if (raw > max) {
                            message.warning(`Only ${max} left in stock`)
                          }
                          const qty = Math.max(1, Math.min(raw || 1, max))
                          dispatch({ type: 'UPDATE_QTY', payload: { id: i.id, qty } })
                        }}
                        className="w-24"
                      />
                    </div>
                    <div className="text-right font-bold text-indigo-600">{formatPrice(i.price * i.qty)}</div>
                    <div className="text-center">
                      <button 
                        onClick={()=>dispatch({type:'REMOVE_ITEM', payload:{id:i.id}})} 
                        className="text-red-600 hover:text-red-700 font-bold transition"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 h-fit">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
            <div className="space-y-4 border-b pb-4">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span className="font-semibold">{formatPrice(totals.shipping)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax (5%)</span>
                <span className="font-semibold">{formatPrice(totals.tax)}</span>
              </div>
            </div>
            <div className="flex justify-between text-2xl font-bold text-gray-900 mt-4 mb-6">
              <span>Total</span>
              <span className="text-indigo-600">{formatPrice(totals.grandTotal)}</span>
            </div>
            <Link to="/checkout" className="w-full block bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition text-center mb-3">
              Proceed to Checkout
            </Link>
            <button onClick={() => navigate('/')} className="w-full border-2 border-gray-300 text-gray-900 py-2 rounded-lg font-bold hover:border-gray-400 transition">
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
