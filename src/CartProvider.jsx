import { useEffect, useState } from "react"
import { CartContext } from "./cart"

export function CartProvider({ children }) {
  const [items, setitems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cart")) || [] } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items))
  }, [items])

  const add = (product) =>
    setitems((prev) =>
      prev.some((i) => i._id === product._id)
        ? prev.map((i) => (i._id === product._id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }]
    )

  const setQty = (id, qty) =>
    setitems((prev) => prev.map((i) => (i._id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0))

  const remove = (id) => setitems((prev) => prev.filter((i) => i._id !== id))

  const clear = () => setitems([])

  const count = items.reduce((n, i) => n + i.qty, 0)
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0)

  return (
    <CartContext.Provider value={{ items, add, setQty, remove, clear, count, total }}>
      {children}
    </CartContext.Provider>
  )
}
