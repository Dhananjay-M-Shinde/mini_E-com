import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CheckoutWizard from '../components/CheckoutWizard'
import { useCartState, useCartDispatch } from '../context/CartContext'
import { calculateTotals } from '../utils/totals'
import { decrementStock, getProductById } from '../lib/productStore'
import { notification } from 'antd'
import { formatPrice } from '../utils/price'

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name:'', phone:'', addressLine:'', city:'', pincode:'' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const cart = useCartState()
  const dispatch = useCartDispatch()
  const navigate = useNavigate()
  const totals = calculateTotals(cart.items)
  const [orderError, setOrderError] = useState<string | null>(null)

  function validateForm() {
    const newErrors: Record<string, string> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.phone.trim()) newErrors.phone = 'Phone is required'
    if (!/^\d{10}$/.test(form.phone)) newErrors.phone = 'Phone must be 10 digits'
    if (!form.addressLine.trim()) newErrors.addressLine = 'Address is required'
    if (!form.city.trim()) newErrors.city = 'City is required'
    if (!form.pincode.trim()) newErrors.pincode = 'Pincode is required'
    if (!/^\d{6}$/.test(form.pincode)) newErrors.pincode = 'Pincode must be 6 digits'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function proceedToReview() {
    if (validateForm()) { setOrderError(null); setStep(2) }
  }

  function confirmOrder() {
    // validate quantities against current stock
    for (const it of cart.items) {
      const p = getProductById(it.id)
      if (!p) {
        setOrderError(`Product ${it.id} not found`) 
        return
      }
      if (it.qty > p.stock) {
        setOrderError(`Not enough stock for ${p.name}. Available: ${p.stock}`)
        return
      }
    }
    // decrement product stock before clearing cart
    decrementStock(cart.items.map(i => ({ id: i.id, qty: i.qty })))
    const id = 'ORD-' + Date.now()
    dispatch({ type: 'CLEAR' })
    notification.success({
      message: `Order placed — ${id}`,
      description: `Total: ${formatPrice(totals.grandTotal)} • Items: ${cart.items.length}`,
      duration: 6,
    })
    navigate(`/order-success/${id}`)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
      <CheckoutWizard step={step} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-8">
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Delivery Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input 
                      value={form.name} 
                      onChange={e=>setForm({...form, name:e.target.value})} 
                      placeholder="John Doe"
                      className={`w-full border-2 rounded-lg px-4 py-3 focus:outline-none transition ${
                        errors.name ? 'border-red-500' : 'border-gray-200 focus:border-indigo-600'
                      }`}
                    />
                    {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input 
                      value={form.phone} 
                      onChange={e=>setForm({...form, phone:e.target.value})} 
                      placeholder="9876543210"
                      className={`w-full border-2 rounded-lg px-4 py-3 focus:outline-none transition ${
                        errors.phone ? 'border-red-500' : 'border-gray-200 focus:border-indigo-600'
                      }`}
                    />
                    {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                    <input 
                      value={form.addressLine} 
                      onChange={e=>setForm({...form, addressLine:e.target.value})} 
                      placeholder="123 Main Street"
                      className={`w-full border-2 rounded-lg px-4 py-3 focus:outline-none transition ${
                        errors.addressLine ? 'border-red-500' : 'border-gray-200 focus:border-indigo-600'
                      }`}
                    />
                    {errors.addressLine && <p className="text-red-600 text-sm mt-1">{errors.addressLine}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                      <input 
                        value={form.city} 
                        onChange={e=>setForm({...form, city:e.target.value})} 
                        placeholder="New Delhi"
                        className={`w-full border-2 rounded-lg px-4 py-3 focus:outline-none transition ${
                          errors.city ? 'border-red-500' : 'border-gray-200 focus:border-indigo-600'
                        }`}
                      />
                      {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Pincode</label>
                      <input 
                        value={form.pincode} 
                        onChange={e=>setForm({...form, pincode:e.target.value})} 
                        placeholder="110001"
                        className={`w-full border-2 rounded-lg px-4 py-3 focus:outline-none transition ${
                          errors.pincode ? 'border-red-500' : 'border-gray-200 focus:border-indigo-600'
                        }`}
                      />
                      {errors.pincode && <p className="text-red-600 text-sm mt-1">{errors.pincode}</p>}
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button 
                    onClick={proceedToReview} 
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition"
                  >
                    Continue to Review
                  </button>
                </div>
              </div>
            )}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Your Order</h2>
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <h3 className="font-bold text-gray-900 mb-4">Delivery Address</h3>
                  <p className="text-gray-700">{form.name}</p>
                  <p className="text-gray-700">{form.phone}</p>
                  <p className="text-gray-700">{form.addressLine}</p>
                  <p className="text-gray-700">{form.city} - {form.pincode}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <h3 className="font-bold text-gray-900 mb-4">Items ({cart.items.length})</h3>
                  <div className="space-y-3">
                    {cart.items.map(i => (
                      <div key={i.id} className="flex justify-between text-gray-700">
                        <span>{i.name} x {i.qty}</span>
                        <span className="font-semibold">{formatPrice(i.price * i.qty)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {orderError && <p className="text-red-600 mb-4">{orderError}</p>}
                <div className="flex gap-3">
                  <button 
                    onClick={() => { setOrderError(null); setStep(1) }} 
                    className="flex-1 border-2 border-gray-300 text-gray-900 py-3 rounded-lg font-bold hover:border-gray-400 transition"
                  >
                    Edit Details
                  </button>
                  <button 
                    onClick={confirmOrder} 
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 h-fit">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Order Total</h3>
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
          <div className="flex justify-between text-2xl font-bold text-gray-900 mt-4">
            <span>Total</span>
            <span className="text-indigo-600">{formatPrice(totals.grandTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
