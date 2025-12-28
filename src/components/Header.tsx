import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartState } from '../context/CartContext'

export default function Header() {
  const cart = useCartState()
  const navigate = useNavigate()
  const user = localStorage.getItem('shop_user')

  const logout = () => {
    localStorage.removeItem('shop_user')
    navigate('/login')
  }

  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-indigo-600 group-hover:scale-110 transition-transform">S</div>
          <span className="text-2xl font-bold text-white hidden sm:inline">ShopSphere</span>
        </Link>
        <nav className="flex items-center gap-6 flex-wrap">
          <Link to="/" className="text-white hover:text-gray-100 transition text-sm font-medium">Home</Link>
          <Link to="/admin" className="text-white hover:text-gray-100 transition text-sm font-medium">Admin</Link>
          <Link to="/cart" className="relative inline-flex items-center gap-1 bg-white text-indigo-600 px-4 py-2 rounded-full hover:scale-105 transition-transform font-medium text-sm shadow-md">
            <span>🛒</span>
            <span>Cart</span>
            {cart.items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {cart.items.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-white text-sm font-medium max-w-[120px] truncate hidden sm:inline">Hi, {user}!</span>
              <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition text-sm font-medium">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition font-medium text-sm">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
