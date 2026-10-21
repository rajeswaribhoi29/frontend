import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { api } from "./api"

function Orders() {
  const [orders, setorders] = useState(null)
  const [error, seterror] = useState("")

  useEffect(() => {
    api("/orders")
      .then((data) => (Array.isArray(data) ? setorders(data) : seterror(data.msg)))
      .catch(() => seterror("Could not reach the server"))
  }, [])

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-serif text-5xl tracking-tight">Orders</h1>

      {error && <p className="mt-8 text-muted">{error}</p>}
      {orders?.length === 0 && (
        <p className="mt-8 text-muted">
          No orders yet. <Link to="/products" className="link">Browse products</Link>
        </p>
      )}

      <div className="mt-10 flex flex-col gap-6">
        {orders?.map((o) => (
          <article key={o._id} className="rounded-xl border border-line bg-surface p-6">
            <header className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
              <span>{new Date(o.createdAt).toLocaleDateString()} · #{o._id.slice(-6)}</span>
              <span className="rounded-full bg-tint px-3 py-1 text-xs uppercase tracking-wider text-accent">{o.status}</span>
            </header>
            <ul className="mt-4 divide-y divide-line">
              {o.items.map((i) => (
                <li key={i._id} className="flex items-center gap-4 py-3">
                  <img src={i.image} alt="" className="h-14 w-14 rounded-md bg-tint object-contain p-1" />
                  <span className="line-clamp-1 flex-1 text-sm">{i.title} × {i.qty}</span>
                  <span className="text-sm">${(i.price * i.qty).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">Delivering to: {o.address}</p>
            <p className="mt-1 text-right font-medium">Total <span className="text-accent">${o.total.toFixed(2)}</span></p>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Orders
