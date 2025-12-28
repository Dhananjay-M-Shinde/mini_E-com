import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { message } from 'antd'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const loc = useLocation()

  const from = (loc.state as any)?.from?.pathname || '/'

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (username.trim() === '' || password.trim() === '') {
      setError('Username and password are required')
      message.error('Username and password are required')
      return
    }
    localStorage.setItem('shop_user', username)
    message.success('Login successful')
    navigate(from, { replace: true })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-3xl">🛍️</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">ShopSphere</h1>
            <p className="text-gray-600 mt-2">Welcome back!</p>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
              <input 
                value={username} 
                onChange={e=>setUsername(e.target.value)} 
                placeholder="Enter your username"
                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600 transition" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={e=>setPassword(e.target.value)} 
                placeholder="Enter your password"
                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600 transition" 
              />
            </div>
            {error && <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-3 rounded">{error}</div>}
            <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition mt-6">
              Login
            </button>
          </form>
          <p className="text-center text-gray-600 text-sm mt-6">
            Demo: Use any username & password
          </p>
        </div>
      </div>
    </div>
  )
}
