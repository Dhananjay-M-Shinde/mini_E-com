import React, { createContext, useContext, useEffect, useReducer } from 'react'
import { getProductById } from '../lib/productStore'

export type CartItem = {
  id: string
  name: string
  price: number
  qty: number
}

type State = {
  items: CartItem[]
}

type Action =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QTY'; payload: { id: string; qty: number } }
  | { type: 'CLEAR' }

const initialState: State = { items: [] }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.items.find(i => i.id === action.payload.id)
      const product = getProductById(action.payload.id)
      const maxStock = product ? product.stock : undefined
      if (exists) {
        const desired = exists.qty + action.payload.qty
        const qty = typeof maxStock === 'number' ? Math.min(desired, maxStock) : desired
        return {
          items: state.items.map(i => i.id === action.payload.id ? { ...i, qty } : i)
        }
      }
      const initialQty = typeof maxStock === 'number' ? Math.min(action.payload.qty, maxStock) : action.payload.qty
      return { items: [...state.items, { ...action.payload, qty: initialQty }] }
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter(i => i.id !== action.payload.id) }
    case 'UPDATE_QTY': {
      const product = getProductById(action.payload.id)
      const maxStock = product ? product.stock : undefined
      const qty = typeof maxStock === 'number' ? Math.min(action.payload.qty, Math.max(1, maxStock)) : Math.max(1, action.payload.qty)
      return { items: state.items.map(i => i.id === action.payload.id ? { ...i, qty } : i) }
    }
    case 'CLEAR':
      return { items: [] }
    default:
      return state
  }
}

const CartStateContext = createContext<State | undefined>(undefined)
const CartDispatchContext = createContext<React.Dispatch<Action> | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, init => {
    try {
      const raw = localStorage.getItem('shop_cart')
      return raw ? JSON.parse(raw) : init
    } catch {
      return init
    }
  })

  useEffect(() => {
    localStorage.setItem('shop_cart', JSON.stringify(state))
  }, [state])

  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>{children}</CartDispatchContext.Provider>
    </CartStateContext.Provider>
  )
}

export function useCartState() {
  const ctx = useContext(CartStateContext)
  if (!ctx) throw new Error('useCartState must be used within CartProvider')
  return ctx
}

export function useCartDispatch() {
  const ctx = useContext(CartDispatchContext)
  if (!ctx) throw new Error('useCartDispatch must be used within CartProvider')
  return ctx
}
