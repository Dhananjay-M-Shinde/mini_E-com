import React, { useState, useMemo, useEffect } from 'react'
import { getAllProducts, addProduct, updateProduct, Product } from '../lib/productStore'
import { message } from 'antd'

export default function Admin() {
  const [items, setItems] = useState<Product[]>([])
  const [form, setForm] = useState({ name:'', category:'', price:'', image:'', description:'' })
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setItems(getAllProducts())
  }, [])

  const categories = Array.from(new Set(items.map(i => i.category)))

  const filteredItems = useMemo(() => {
    return items.filter(i => 
      i.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (!filterCategory || i.category === filterCategory)
    )
  }, [items, searchQuery, filterCategory])

  function add() {
    if (!form.name.trim() || !form.category.trim() || !form.price.trim()) return
    const newItem: Product = {
      id: 'p-'+Date.now(),
      name: form.name,
      category: form.category,
      price: Number(form.price),
      rating: 4.5,
      stock: 50,
      image: '/images/product.jpg',
      description: form.description || 'Premium quality product'
    }
    addProduct(newItem)
    setItems(getAllProducts())
    setForm({name:'',category:'',price:'',image:'', description:''})
    setAdded(true)
    message.success('Product added')
    setTimeout(() => setAdded(false), 2000)
  }

  function saveEdits(id: string, changes: Partial<Product>) {
    updateProduct(id, changes)
    setItems(getAllProducts())
    message.success('Product updated')
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Product Management</h1>
        <p className="text-gray-600">Manage your product catalog</p>
      </div>

      {/* Add Product Form */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Add New Product</h2>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="text-2xl text-gray-600 hover:text-gray-900"
          >
            {showForm ? '✕' : '+'}
          </button>
        </div>
        {showForm && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              placeholder="Product Name" 
              value={form.name} 
              onChange={e=>setForm({...form, name:e.target.value})} 
              className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600" 
            />
            <input 
              placeholder="Category" 
              value={form.category} 
              onChange={e=>setForm({...form, category:e.target.value})} 
              className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600" 
            />
            <input 
              placeholder="Price (in INR)" 
              value={form.price} 
              onChange={e=>setForm({...form, price:e.target.value})} 
              className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600" 
            />
            <input 
              placeholder="Description" 
              value={form.description} 
              onChange={e=>setForm({...form, description:e.target.value})} 
              className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600" 
            />
            <button 
              onClick={add} 
              className={`col-span-1 md:col-span-2 py-3 rounded-lg font-bold text-white transition-all ${
                added 
                  ? 'bg-green-500' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg'
              }`}
            >
              {added ? '✓ Product Added!' : '+ Add Product'}
            </button>
          </div>
        )}
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Filter Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            placeholder="🔍 Search by name..." 
            value={searchQuery} 
            onChange={e=>setSearchQuery(e.target.value)} 
            className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600" 
          />
          <select 
            value={filterCategory} 
            onChange={e=>setFilterCategory(e.target.value)} 
            className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-600 bg-white"
          >
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Products ({filteredItems.length})</h2>
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <p className="text-gray-600 text-lg">No products found</p>
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map(i=> (
              <AdminProductCard key={i.id} product={i} onSave={saveEdits} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function AdminProductCard({ product, onSave }: { product: Product, onSave: (id: string, changes: Partial<Product>) => void }) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: product.name, price: String(product.price), stock: String(product.stock), category: product.category, description: product.description || '' })

  function save() {
    onSave(product.id, { name: form.name, price: Number(form.price), stock: Number(form.stock), category: form.category, description: form.description })
    setEditing(false)
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-4 border-l-4 border-indigo-600">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          {!editing ? (
            <>
              <h3 className="font-bold text-gray-900">{product.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{product.id}</p>
            </>
          ) : (
            <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full border px-2 py-1 rounded" />
          )}
        </div>
        <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-semibold">{product.category}</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-sm mb-3">
        <div className="bg-gray-50 p-2 rounded">
          <p className="text-gray-600 text-xs">Price</p>
          {!editing ? <p className="font-bold text-gray-900">₹{product.price}</p> : <input value={form.price} onChange={e=>setForm({...form, price:e.target.value})} className="w-full border px-2 py-1 rounded" />}
        </div>
        <div className="bg-gray-50 p-2 rounded">
          <p className="text-gray-600 text-xs">Stock</p>
          {!editing ? <p className="font-bold text-gray-900">{product.stock}</p> : <input value={form.stock} onChange={e=>setForm({...form, stock:e.target.value})} className="w-full border px-2 py-1 rounded" />}
        </div>
        <div className="bg-gray-50 p-2 rounded">
          <p className="text-gray-600 text-xs">Rating</p>
          <p className="font-bold text-yellow-600">★{product.rating}</p>
        </div>
      </div>
      <p className="text-xs text-gray-600 mt-3 line-clamp-2">{product.description}</p>
      <div className="mt-3 flex gap-2">
        {!editing ? (
          <button onClick={()=>setEditing(true)} className="px-3 py-1 bg-indigo-600 text-white rounded">Edit</button>
        ) : (
          <>
            <button onClick={save} className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
            <button onClick={()=>setEditing(false)} className="px-3 py-1 border rounded">Cancel</button>
          </>
        )}
      </div>
    </div>
  )
}
