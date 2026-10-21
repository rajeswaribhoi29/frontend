import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api } from "./api"
import { useCart } from "./cart"

function Checkout() {
  const { items, total, clear } = useCart()
  const navigate = useNavigate()
  const [address, setaddress] = useState("")
  const [error, seterror] = useState("")
  const [loading, setloading] = useState(false)
  const [placed, setplaced] = useState(false)

  useEffect(() => {
    if (!placed) return
    const timer = setTimeout(() => navigate("/orders"), 2500)
    return () => clearTimeout(timer)
  }, [placed, navigate])

  async function submit(e) {
    e.preventDefault()
    seterror("")
    setloading(true)
    try {
      const data = await api("/orders", { address, items: items.map(({ _id, qty }) => ({ _id, qty })) })
      if (!data._id) return seterror(data.msg || "Could not place the order")
      clear()
      setplaced(true)
    } catch {
      seterror("Could not reach the server")
    } finally {
      setloading(false)
    }
  }

  if (placed)
    return (
      <main className="rise mx-auto max-w-xl px-6 py-32 text-center">
        <h1 className="font-serif text-5xl tracking-tight text-accent">Congratulations!</h1>
        <p className="mt-4 text-lg text-muted">Your order has been placed. Taking you to your orders...</p>
        <Link to="/orders" className="link mt-6 inline-block">Go now</Link>
      </main>
    )

  if (items.length === 0)
    return <p className="py-24 text-center text-muted">Your cart is empty.</p>

  return (
    <main className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-2">
      <form onSubmit={submit} className="flex flex-col gap-5">
        <h1 className="font-serif text-4xl tracking-tight">Checkout</h1>
        <div>
          <label htmlFor="address" className="field-label">Delivery address</label>
          <textarea id="address" rows={4} value={address} onChange={(e) => setaddress(e.target.value)} required className="field" />
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button type="submit" disabled={loading} className="btn disabled:opacity-60">
          {loading ? "Placing order..." : `Place order · $${total.toFixed(2)}`}
        </button>
      </form>

      <section className="h-fit rounded-xl border border-line bg-surface p-6">
        <h2 className="font-medium">Order summary</h2>
        <ul className="mt-4 divide-y divide-line text-sm">
          {items.map((i) => (
            <li key={i._id} className="flex justify-between gap-4 py-3">
              <span className="line-clamp-1">{i.title} × {i.qty}</span>
              <span>${(i.price * i.qty).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between font-medium">
          <span>Total</span><span className="text-accent">${total.toFixed(2)}</span>
        </p>
      </section>
    </main>
  )
}

export default Checkout
